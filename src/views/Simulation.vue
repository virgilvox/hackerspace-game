<template>
  <div class="px-4 py-6 max-w-7xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl md:text-4xl font-mono font-bold gradient-text mb-2">Full Simulation</h1>
      <p class="text-sm md:text-base text-gray-400">Watch your hackerspace evolve over time</p>
    </div>

    <!-- Mobile-responsive grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
      <!-- Main Simulation Area -->
      <div class="lg:col-span-2 space-y-4">
        <!-- Canvas Simulation -->
        <div class="sim-container">
          <canvas ref="simCanvas" class="w-full h-64 md:h-96 bg-dark-900 rounded"></canvas>
        </div>

        <!-- Control Buttons -->
        <div class="grid grid-cols-3 gap-2">
          <button @click="startSimulation" :disabled="isRunning" class="btn-sim">
            <PlayIcon class="w-4 h-4" />
            <span class="hidden sm:inline ml-1">Start</span>
          </button>
          <button @click="pauseSimulation" :disabled="!isRunning" class="btn-sim">
            <PauseIcon class="w-4 h-4" />
            <span class="hidden sm:inline ml-1">Pause</span>
          </button>
          <button @click="resetSimulation" class="btn-sim">
            <ArrowPathIcon class="w-4 h-4" />
            <span class="hidden sm:inline ml-1">Reset</span>
          </button>
        </div>

        <!-- Timeline -->
        <div class="bg-dark-700 rounded-lg p-3">
          <div class="flex justify-between text-xs mb-2">
            <span class="font-mono text-gray-400">Progress</span>
            <span class="font-mono text-cyan-400">Year {{ currentYear }}, Month {{ currentMonth }}</span>
          </div>
          <div class="h-2 bg-dark-900 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-orange-500 to-cyan-400 transition-all duration-300"
                 :style="{width: timeProgress + '%'}"></div>
          </div>
        </div>

        <!-- Key Metrics -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
          <MetricCard
            label="Members"
            :value="stats.members"
            :trend="memberTrend"
            color="cyan"
          />
          <MetricCard
            label="Trust"
            :value="`${stats.trust}%`"
            :trend="trustTrend"
            color="green"
          />
          <MetricCard
            label="Output"
            :value="`${stats.productivity}%`"
            :trend="productivityTrend"
            color="orange"
          />
          <MetricCard
            label="Health"
            :value="stats.health"
            :trend="null"
            :color="healthColor"
          />
        </div>
      </div>

      <!-- Side Panel -->
      <div class="space-y-4">
        <!-- Configuration -->
        <div class="card">
          <h3 class="text-sm font-mono font-bold text-cyan-400 mb-3">Configuration</h3>

          <div class="space-y-3">
            <div>
              <label class="block text-xs text-gray-400 mb-1">Governance</label>
              <select
                v-model="config.governance"
                @change="applyConfig"
                class="w-full bg-dark-900 border border-gray-700 rounded px-2 py-1 text-sm"
              >
                <option value="consensus">Consensus</option>
                <option value="board">Board + Do-ocracy</option>
                <option value="doocracy">Pure Do-ocracy</option>
                <option value="bdfl">BDFL</option>
              </select>
            </div>

            <div>
              <div class="flex justify-between text-xs mb-1">
                <label class="text-gray-400">Starting Members</label>
                <span class="font-mono text-cyan-400">{{ config.memberCount }}</span>
              </div>
              <input
                type="range"
                v-model="config.memberCount"
                @input="applyConfig"
                min="5"
                max="50"
                class="w-full h-1 bg-dark-900 rounded-full"
              />
            </div>

            <div>
              <div class="flex justify-between text-xs mb-1">
                <label class="text-gray-400">Builder Ratio</label>
                <span class="font-mono text-cyan-400">{{ config.builderRatio }}%</span>
              </div>
              <input
                type="range"
                v-model="config.builderRatio"
                @input="applyConfig"
                min="10"
                max="60"
                class="w-full h-1 bg-dark-900 rounded-full"
              />
            </div>
          </div>
        </div>

        <!-- Event Actions -->
        <div class="card">
          <h3 class="text-sm font-mono font-bold text-cyan-400 mb-3">Trigger Events</h3>
          <div class="grid grid-cols-2 gap-2">
            <button @click="triggerEvent('growth')" class="btn-event">
              <ArrowTrendingUpIcon class="w-4 h-4" />
              <span class="text-xs">Growth</span>
            </button>
            <button @click="triggerEvent('conflict')" class="btn-event">
              <BoltIcon class="w-4 h-4" />
              <span class="text-xs">Conflict</span>
            </button>
            <button @click="triggerEvent('project')" class="btn-event">
              <RocketLaunchIcon class="w-4 h-4" />
              <span class="text-xs">Project</span>
            </button>
            <button @click="triggerEvent('funding')" class="btn-event">
              <BanknotesIcon class="w-4 h-4" />
              <span class="text-xs">Funding</span>
            </button>
          </div>
        </div>

        <!-- Event Log -->
        <div class="card">
          <h3 class="text-sm font-mono font-bold text-cyan-400 mb-3">Event Log</h3>
          <div class="event-log">
            <div v-for="event in events.slice(0, 10)" :key="event.id"
                 class="log-entry" :class="event.type">
              <span class="text-xs">{{ formatTime(event.timestamp) }}</span>
              {{ event.message }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  PlayIcon,
  PauseIcon,
  ArrowPathIcon,
  ArrowTrendingUpIcon,
  BoltIcon,
  RocketLaunchIcon,
  BanknotesIcon
} from '@heroicons/vue/24/solid'
import { format } from 'date-fns'
import MetricCard from '@/components/simulation/MetricCard.vue'

const simCanvas = ref<HTMLCanvasElement>()

const isRunning = ref(false)
const currentYear = ref(0)
const currentMonth = ref(1)
const simulationSpeed = 1000 // ms per month

const stats = ref({
  members: 15,
  trust: 75,
  productivity: 60,
  conflictLevel: 'Low',
  health: 'Good',
  funds: 25000
})

const previousStats = ref({ ...stats.value })

const events = ref<Array<{
  id: string
  message: string
  type: 'positive' | 'negative' | 'neutral'
  timestamp: Date
}>>([])

const config = ref({
  governance: 'board',
  memberCount: 15,
  builderRatio: 30,
  cocStrength: 50
})

// Canvas animation variables
let animationId: number | null = null
const particles: any[] = []

const timeProgress = computed(() => ((currentYear.value * 12 + currentMonth.value) / 60) * 100)

const memberTrend = computed(() => stats.value.members > previousStats.value.members ? 'up' : stats.value.members < previousStats.value.members ? 'down' : null)
const trustTrend = computed(() => stats.value.trust > previousStats.value.trust ? 'up' : stats.value.trust < previousStats.value.trust ? 'down' : null)
const productivityTrend = computed(() => stats.value.productivity > previousStats.value.productivity ? 'up' : stats.value.productivity < previousStats.value.productivity ? 'down' : null)

const healthColor = computed(() => {
  switch(stats.value.health) {
    case 'Critical': return 'red'
    case 'Poor': return 'orange'
    case 'Fair': return 'yellow'
    default: return 'green'
  }
})

onMounted(() => {
  initCanvas()
  addEvent('Hackerspace simulation initialized', 'neutral')
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  isRunning.value = false
})

const initCanvas = () => {
  if (!simCanvas.value) return

  const rect = simCanvas.value.getBoundingClientRect()
  simCanvas.value.width = rect.width
  simCanvas.value.height = rect.height

  // Initialize particles for members
  for (let i = 0; i < config.value.memberCount; i++) {
    particles.push(createParticle())
  }

  animate()
}

const createParticle = () => {
  const types = ['builder', 'talker', 'lurker', 'drama']
  const colors = {
    builder: '#00d4aa',
    talker: '#9d4edd',
    lurker: '#888888',
    drama: '#ef476f'
  }

  const type = Math.random() < config.value.builderRatio / 100 ? 'builder' :
               Math.random() < 0.3 ? 'talker' :
               Math.random() < 0.1 ? 'drama' : 'lurker'

  return {
    x: Math.random() * simCanvas.value!.width,
    y: Math.random() * simCanvas.value!.height,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
    radius: 5,
    type,
    color: colors[type],
    connections: []
  }
}

const animate = () => {
  if (!simCanvas.value) return
  const ctx = simCanvas.value.getContext('2d')!

  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, simCanvas.value.width, simCanvas.value.height)

  // Update and draw particles
  particles.forEach((p, i) => {
    // Update position
    p.x += p.vx
    p.y += p.vy

    // Bounce off walls
    if (p.x < p.radius || p.x > simCanvas.value!.width - p.radius) p.vx *= -1
    if (p.y < p.radius || p.y > simCanvas.value!.height - p.radius) p.vy *= -1

    // Draw connections (trust lines)
    particles.slice(i + 1).forEach(p2 => {
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y)
      if (dist < 100) {
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.strokeStyle = `rgba(0, 212, 170, ${(100 - dist) / 200})`
        ctx.stroke()
      }
    })

    // Draw particle
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
    ctx.fillStyle = p.color
    ctx.fill()
  })

  // Draw stats overlay
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
  ctx.fillRect(10, 10, 150, 60)
  ctx.fillStyle = '#00d4aa'
  ctx.font = '12px monospace'
  ctx.fillText(`Trust: ${stats.value.trust}%`, 20, 30)
  ctx.fillText(`Productivity: ${stats.value.productivity}%`, 20, 50)

  animationId = requestAnimationFrame(animate)
}

const startSimulation = () => {
  isRunning.value = true
  addEvent('Simulation started', 'positive')
  simulationLoop()
}

const pauseSimulation = () => {
  isRunning.value = false
  addEvent('Simulation paused', 'neutral')
}

const resetSimulation = () => {
  isRunning.value = false
  currentYear.value = 0
  currentMonth.value = 1
  stats.value = {
    members: config.value.memberCount,
    trust: 75,
    productivity: 60,
    conflictLevel: 'Low',
    health: 'Good',
    funds: 25000
  }
  previousStats.value = { ...stats.value }
  events.value = []
  particles.length = 0
  for (let i = 0; i < config.value.memberCount; i++) {
    particles.push(createParticle())
  }
  addEvent('Simulation reset', 'neutral')
}

const simulationLoop = () => {
  if (!isRunning.value) return

  previousStats.value = { ...stats.value }

  currentMonth.value++
  if (currentMonth.value > 12) {
    currentMonth.value = 1
    currentYear.value++
  }

  updateStats()
  checkForEvents()

  setTimeout(simulationLoop, simulationSpeed)
}

const updateStats = () => {
  // Governance affects how stats evolve
  const govEffects = {
    consensus: { trust: 0.5, productivity: -0.3, conflict: -0.2 },
    board: { trust: 0.2, productivity: 0.3, conflict: 0.1 },
    doocracy: { trust: -0.1, productivity: 0.5, conflict: 0.2 },
    bdfl: { trust: -0.3, productivity: 0.4, conflict: 0.3 }
  }

  const effect = govEffects[config.value.governance as keyof typeof govEffects]

  stats.value.trust = Math.max(0, Math.min(100,
    stats.value.trust + effect.trust + (Math.random() - 0.5) * 5
  ))

  stats.value.productivity = Math.max(0, Math.min(100,
    stats.value.productivity + effect.productivity + (Math.random() - 0.5) * 5
  ))

  // Update health based on trust and productivity
  const healthScore = (stats.value.trust + stats.value.productivity) / 2
  if (healthScore < 30) stats.value.health = 'Critical'
  else if (healthScore < 50) stats.value.health = 'Poor'
  else if (healthScore < 70) stats.value.health = 'Fair'
  else stats.value.health = 'Good'

  // Update funds
  stats.value.funds += Math.floor((stats.value.members * 50) - 2000 + Math.random() * 1000)
}

const checkForEvents = () => {
  const eventChance = Math.random()

  if (eventChance < 0.1) {
    stats.value.members++
    particles.push(createParticle())
    addEvent('New member joined', 'positive')
  } else if (eventChance < 0.15 && stats.value.trust < 50) {
    stats.value.members = Math.max(5, stats.value.members - 1)
    particles.pop()
    addEvent('Member left due to low trust', 'negative')
  } else if (eventChance < 0.2) {
    if (Math.random() > 0.5) {
      stats.value.productivity += 5
      addEvent('Project completed successfully', 'positive')
    } else {
      stats.value.trust -= 3
      addEvent('Project failed - trust decreased', 'negative')
    }
  }
}

const triggerEvent = (type: string) => {
  switch(type) {
    case 'growth':
      const newMembers = Math.floor(Math.random() * 5) + 3
      stats.value.members += newMembers
      for (let i = 0; i < newMembers; i++) {
        particles.push(createParticle())
      }
      stats.value.funds += 5000
      addEvent(`Growth spurt: ${newMembers} new members joined`, 'positive')
      break
    case 'conflict':
      stats.value.trust -= 15
      stats.value.productivity -= 10
      addEvent('Major conflict erupted', 'negative')
      break
    case 'project':
      stats.value.productivity += 10
      stats.value.trust += 5
      addEvent('Successful project boosted morale', 'positive')
      break
    case 'funding':
      stats.value.funds += 10000
      addEvent('Received grant funding', 'positive')
      break
  }
}

const applyConfig = () => {
  // Adjust particles when member count changes
  const diff = config.value.memberCount - particles.length
  if (diff > 0) {
    for (let i = 0; i < diff; i++) {
      particles.push(createParticle())
    }
  } else if (diff < 0) {
    particles.splice(diff)
  }
  stats.value.members = config.value.memberCount
  addEvent(`Configuration updated`, 'neutral')
}

const addEvent = (message: string, type: 'positive' | 'negative' | 'neutral') => {
  events.value.unshift({
    id: Date.now().toString(),
    message,
    type,
    timestamp: new Date()
  })
  if (events.value.length > 50) {
    events.value.pop()
  }
}

const formatTime = (date: Date) => format(date, 'HH:mm')
</script>

<style scoped>
.sim-container {
  @apply bg-dark-800 border border-gray-700 rounded-lg overflow-hidden;
}

.btn-sim {
  @apply flex items-center justify-center px-3 py-2;
  @apply bg-dark-700 text-gray-300 rounded transition-all;
  @apply hover:bg-orange-500 hover:text-dark-900;
  @apply disabled:opacity-50 disabled:cursor-not-allowed;
}

.btn-event {
  @apply flex flex-col items-center gap-1 p-3;
  @apply bg-dark-900 rounded transition-all;
  @apply hover:bg-dark-700 hover:border-cyan-400;
}

.card {
  @apply bg-dark-700 border border-gray-800 rounded-lg p-4;
}

.event-log {
  @apply bg-dark-900 rounded p-2 max-h-48 overflow-y-auto space-y-1;
}

.log-entry {
  @apply text-xs py-1 flex items-start gap-2;
}

.log-entry.positive {
  @apply text-green-400;
}

.log-entry.negative {
  @apply text-red-400;
}

.log-entry.neutral {
  @apply text-yellow-400;
}
</style>