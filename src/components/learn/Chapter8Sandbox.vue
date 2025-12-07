<template>
  <div class="chapter">
    <div class="chapter-header">
      <span class="chapter-number">Chapter 8</span>
      <h2 class="chapter-title">Your Hackerspace Sandbox</h2>
    </div>

    <div class="prose">
      <p>
        Now put it all together. Configure your own hackerspace simulation and
        <span class="highlight">watch how your choices shape the community</span>.
      </p>

      <div class="quote-block">
        <p>
          "The best way to understand a system is to change it and observe what happens."
        </p>
      </div>
    </div>

    <div class="sim-container">
      <div class="sim-title">Hackerspace Sandbox</div>

      <p class="text-sm text-gray-400 mb-4">
        Experiment freely. Try different configurations. See what makes a space thrive or fail.
      </p>

      <!-- Configuration Panel -->
      <div class="config-panel">
        <h4 class="text-cyan-400 font-bold mb-3">Initial Configuration</h4>

        <div class="config-grid">
          <div class="config-item">
            <label class="config-label">
              <UsersIcon class="w-4 h-4" />
              Starting Members
            </label>
            <input
              v-model.number="config.members"
              type="range"
              min="5"
              max="50"
              class="config-slider"
            />
            <span class="config-value">{{ config.members }}</span>
          </div>

          <div class="config-item">
            <label class="config-label">
              <WrenchScrewdriverIcon class="w-4 h-4" />
              Builder Percentage
            </label>
            <input
              v-model.number="config.builderPercent"
              type="range"
              min="0"
              max="100"
              step="10"
              class="config-slider"
            />
            <span class="config-value">{{ config.builderPercent }}%</span>
          </div>

          <div class="config-item">
            <label class="config-label">
              <ScaleIcon class="w-4 h-4" />
              Governance Model
            </label>
            <select v-model="config.governance" class="config-select">
              <option value="consensus">Consensus</option>
              <option value="board">Board</option>
              <option value="doocracy">Do-ocracy</option>
              <option value="bdfl">BDFL</option>
            </select>
          </div>

          <div class="config-item">
            <label class="config-label">
              <DocumentTextIcon class="w-4 h-4" />
              Code of Conduct Strength
            </label>
            <input
              v-model.number="config.cocStrength"
              type="range"
              min="0"
              max="100"
              step="10"
              class="config-slider"
            />
            <span class="config-value">{{ config.cocStrength }}%</span>
          </div>

          <div class="config-item">
            <label class="config-label">
              <BanknotesIcon class="w-4 h-4" />
              Monthly Funding
            </label>
            <input
              v-model.number="config.funding"
              type="range"
              min="500"
              max="10000"
              step="500"
              class="config-slider"
            />
            <span class="config-value">${{ config.funding }}</span>
          </div>

          <div class="config-item">
            <label class="config-label">
              <BoltIcon class="w-4 h-4" />
              Initial Energy
            </label>
            <input
              v-model.number="config.initialEnergy"
              type="range"
              min="20"
              max="100"
              step="10"
              class="config-slider"
            />
            <span class="config-value">{{ config.initialEnergy }}%</span>
          </div>
        </div>
      </div>

      <!-- Sandbox Visualization -->
      <div class="sandbox-viz">
        <canvas ref="sandboxCanvas" :width="canvasSize.width" :height="canvasSize.height"></canvas>
      </div>

      <!-- Controls -->
      <div class="controls-row">
        <button @click="startSimulation" class="btn-action" :disabled="isRunning">
          <PlayIcon v-if="!isRunning" class="w-4 h-4 inline mr-1" />
          <PauseIcon v-else class="w-4 h-4 inline mr-1" />
          {{ isRunning ? 'Running...' : 'Start Simulation' }}
        </button>
        <button @click="pauseSimulation" class="btn-action">
          <PauseIcon class="w-4 h-4 inline mr-1" />
          Pause
        </button>
        <button @click="stepSimulation" class="btn-action" :disabled="isRunning">
          <ForwardIcon class="w-4 h-4 inline mr-1" />
          Step
        </button>
        <button @click="resetSimulation" class="btn-action">
          <ArrowPathIcon class="w-4 h-4 inline mr-1" />
          Reset
        </button>
      </div>

      <!-- Time Control -->
      <div class="time-control">
        <label class="text-xs text-gray-400">Simulation Speed</label>
        <div class="speed-buttons">
          <button
            v-for="speed in speeds"
            :key="speed.value"
            @click="simSpeed = speed.value"
            class="speed-btn"
            :class="{ active: simSpeed === speed.value }"
          >
            {{ speed.label }}
          </button>
        </div>
      </div>

      <!-- Stats Dashboard -->
      <div class="stats-dashboard">
        <div class="stat-card">
          <CalendarIcon class="w-5 h-5 text-blue-400" />
          <div>
            <div class="stat-value">Year {{ state.year }}</div>
            <div class="stat-label">Month {{ state.month }}</div>
          </div>
        </div>

        <div class="stat-card">
          <UsersIcon class="w-5 h-5 text-purple-400" />
          <div>
            <div class="stat-value">{{ state.members }}</div>
            <div class="stat-label">Members</div>
          </div>
        </div>

        <div class="stat-card">
          <HeartIcon class="w-5 h-5 text-red-400" />
          <div>
            <div class="stat-value">{{ state.trust }}%</div>
            <div class="stat-label">Trust</div>
          </div>
        </div>

        <div class="stat-card">
          <SparklesIcon class="w-5 h-5 text-yellow-400" />
          <div>
            <div class="stat-value">{{ state.productivity }}%</div>
            <div class="stat-label">Productivity</div>
          </div>
        </div>

        <div class="stat-card">
          <BanknotesIcon class="w-5 h-5 text-green-400" />
          <div>
            <div class="stat-value">${{ state.bankAccount }}</div>
            <div class="stat-label">Bank</div>
          </div>
        </div>

        <div class="stat-card">
          <FireIcon class="w-5 h-5" :class="healthColorClass" />
          <div>
            <div class="stat-value" :class="healthColorClass">{{ state.health }}</div>
            <div class="stat-label">Health</div>
          </div>
        </div>
      </div>

      <!-- Event Log -->
      <div class="event-log">
        <h4 class="text-cyan-400 font-bold mb-2">Event Log</h4>
        <div v-for="(event, i) in events.slice(0, 10)" :key="i" class="log-entry" :class="event.type">
          <component :is="event.icon" class="w-3 h-3 inline mr-1" />
          <span class="text-xs">{{ formatTime(event.time) }}</span>
          {{ event.message }}
        </div>
      </div>

      <!-- Insights -->
      <div class="insights-panel">
        <h4 class="text-orange-400 font-bold mb-3">What's Happening?</h4>
        <div class="insight-grid">
          <div v-for="insight in currentInsights" :key="insight.id" class="insight-item">
            <component :is="insight.icon" class="w-5 h-5 flex-shrink-0" :class="insight.colorClass" />
            <div>
              <strong>{{ insight.title }}</strong>
              <p class="text-xs text-gray-400 mt-1">{{ insight.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Experiment Suggestions -->
      <div class="experiments">
        <h4 class="text-purple-400 font-bold mb-3">Try These Experiments</h4>
        <div class="experiment-grid">
          <button
            v-for="experiment in experiments"
            :key="experiment.id"
            @click="applyExperiment(experiment)"
            class="experiment-card"
          >
            <component :is="experiment.icon" class="w-5 h-5 mb-2" :class="experiment.colorClass" />
            <h5>{{ experiment.name }}</h5>
            <p class="text-xs text-gray-400">{{ experiment.description }}</p>
          </button>
        </div>
      </div>
    </div>

    <div class="prose mt-8">
      <h3 class="text-orange-400 text-xl mb-4">What Did You Learn?</h3>

      <p>
        This sandbox represents the complex interplay of factors that determine
        a hackerspace's success. Notice how:
      </p>

      <div class="lesson-list">
        <div class="lesson-item">
          <CheckCircleIcon class="w-5 h-5 text-green-400 flex-shrink-0" />
          <div>
            <strong>No single factor guarantees success.</strong> Even with perfect
            funding, a space can fail from poor governance or lack of trust.
          </div>
        </div>

        <div class="lesson-item">
          <ArrowsRightLeftIcon class="w-5 h-5 text-blue-400 flex-shrink-0" />
          <div>
            <strong>Everything affects everything.</strong> A conflict reduces trust,
            which reduces productivity, which reduces funding, which increases conflict...
          </div>
        </div>

        <div class="lesson-item">
          <ClockIcon class="w-5 h-5 text-purple-400 flex-shrink-0" />
          <div>
            <strong>Time reveals patterns.</strong> Short-term success doesn't
            guarantee long-term sustainability. Watch for cycles and trends.
          </div>
        </div>

        <div class="lesson-item">
          <UserGroupIcon class="w-5 h-5 text-orange-400 flex-shrink-0" />
          <div>
            <strong>People are the core.</strong> Technology, funding, and space
            are important, but community dynamics determine everything.
          </div>
        </div>
      </div>

      <div class="quote-block mt-8">
        <p>
          "Every hackerspace is an experiment in community building. Some experiments
          fail, but we all learn from the results."
        </p>
      </div>

      <h3 class="text-orange-400 text-xl mb-4 mt-8">Take This With You</h3>

      <p>
        Whether you're starting a hackerspace, joining one, or trying to improve
        an existing space, remember:
      </p>

      <div class="takeaway-grid">
        <div class="takeaway-card">
          <LightBulbIcon class="w-6 h-6 text-yellow-400 mb-2" />
          <h4>Start Small</h4>
          <p class="text-xs text-gray-400">
            Begin with a small, committed group. Growth will come if the foundation is solid.
          </p>
        </div>

        <div class="takeaway-card">
          <ShieldCheckIcon class="w-6 h-6 text-green-400 mb-2" />
          <h4>Build Trust First</h4>
          <p class="text-xs text-gray-400">
            Without trust, nothing else works. Invest in relationships before infrastructure.
          </p>
        </div>

        <div class="takeaway-card">
          <DocumentTextIcon class="w-6 h-6 text-blue-400 mb-2" />
          <h4>Document Everything</h4>
          <p class="text-xs text-gray-400">
            Knowledge shouldn't live in one person's head. Share it or lose it.
          </p>
        </div>

        <div class="takeaway-card">
          <HeartIcon class="w-6 h-6 text-red-400 mb-2" />
          <h4>Prevent Burnout</h4>
          <p class="text-xs text-gray-400">
            Make it okay to step back. Better to rest than to burn out completely.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import {
  PlayIcon,
  PauseIcon,
  ForwardIcon,
  ArrowPathIcon,
  UsersIcon,
  WrenchScrewdriverIcon,
  ScaleIcon,
  DocumentTextIcon,
  BanknotesIcon,
  BoltIcon,
  CalendarIcon,
  HeartIcon,
  SparklesIcon,
  FireIcon,
  CheckCircleIcon,
  ArrowsRightLeftIcon,
  ClockIcon,
  UserGroupIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  BeakerIcon,
  RocketLaunchIcon,
  AcademicCapIcon
} from '@heroicons/vue/24/outline'

interface Config {
  members: number
  builderPercent: number
  governance: 'consensus' | 'board' | 'doocracy' | 'bdfl'
  cocStrength: number
  funding: number
  initialEnergy: number
}

interface State {
  year: number
  month: number
  members: number
  trust: number
  productivity: number
  bankAccount: number
  health: string
  burnoutRisk: number
  conflictLevel: number
}

interface Event {
  time: number
  message: string
  type: 'positive' | 'negative' | 'neutral'
  icon: any
}

interface Insight {
  id: string
  title: string
  description: string
  icon: any
  colorClass: string
}

interface Experiment {
  id: string
  name: string
  description: string
  icon: any
  colorClass: string
  config: Partial<Config>
}

const speeds = [
  { value: 0.5, label: '0.5x' },
  { value: 1, label: '1x' },
  { value: 2, label: '2x' },
  { value: 5, label: '5x' }
]

const experiments: Experiment[] = [
  {
    id: 'utopia',
    name: 'Utopia',
    description: 'Perfect conditions',
    icon: SparklesIcon,
    colorClass: 'text-cyan-400',
    config: {
      members: 20,
      builderPercent: 60,
      governance: 'consensus',
      cocStrength: 80,
      funding: 5000,
      initialEnergy: 100
    }
  },
  {
    id: 'chaos',
    name: 'Chaos Mode',
    description: 'Everything wrong',
    icon: FireIcon,
    colorClass: 'text-red-400',
    config: {
      members: 50,
      builderPercent: 10,
      governance: 'bdfl',
      cocStrength: 0,
      funding: 500,
      initialEnergy: 20
    }
  },
  {
    id: 'realistic',
    name: 'Realistic',
    description: 'Common startup',
    icon: BeakerIcon,
    colorClass: 'text-purple-400',
    config: {
      members: 12,
      builderPercent: 40,
      governance: 'doocracy',
      cocStrength: 50,
      funding: 2000,
      initialEnergy: 70
    }
  },
  {
    id: 'growth',
    name: 'Growth Focus',
    description: 'Scale quickly',
    icon: RocketLaunchIcon,
    colorClass: 'text-green-400',
    config: {
      members: 35,
      builderPercent: 30,
      governance: 'board',
      cocStrength: 60,
      funding: 8000,
      initialEnergy: 80
    }
  }
]

const sandboxCanvas = ref<HTMLCanvasElement>()
const canvasSize = ref({ width: 600, height: 400 })
const config = ref<Config>({
  members: 15,
  builderPercent: 40,
  governance: 'doocracy',
  cocStrength: 50,
  funding: 3000,
  initialEnergy: 75
})

const state = ref<State>({
  year: 0,
  month: 0,
  members: 15,
  trust: 75,
  productivity: 60,
  bankAccount: 5000,
  health: 'Good',
  burnoutRisk: 20,
  conflictLevel: 10
})

const events = ref<Event[]>([])
const isRunning = ref(false)
const simSpeed = ref(1)
let simulationInterval: NodeJS.Timeout
let animationId: number
let totalTime = 0

const healthColorClass = computed(() => {
  if (state.value.health === 'Good') return 'text-green-400'
  if (state.value.health === 'Okay') return 'text-yellow-400'
  if (state.value.health === 'Poor') return 'text-orange-400'
  return 'text-red-400'
})

const currentInsights = computed((): Insight[] => {
  const insights: Insight[] = []

  if (state.value.trust < 40) {
    insights.push({
      id: 'low-trust',
      title: 'Trust Crisis',
      description: 'Low trust is causing members to leave and conflicts to escalate.',
      icon: ExclamationTriangleIcon,
      colorClass: 'text-red-400'
    })
  }

  if (state.value.burnoutRisk > 70) {
    insights.push({
      id: 'burnout',
      title: 'Burnout Warning',
      description: 'Key members are overworked. Without intervention, they may leave.',
      icon: FireIcon,
      colorClass: 'text-orange-400'
    })
  }

  if (state.value.productivity > 80 && state.value.trust > 70) {
    insights.push({
      id: 'thriving',
      title: 'Thriving Community',
      description: 'High trust and productivity. This is a golden period - maintain it!',
      icon: SparklesIcon,
      colorClass: 'text-green-400'
    })
  }

  if (state.value.bankAccount < 1000) {
    insights.push({
      id: 'financial',
      title: 'Financial Stress',
      description: 'Low funds threaten rent and equipment. Need fundraising or cuts.',
      icon: BanknotesIcon,
      colorClass: 'text-red-400'
    })
  }

  if (state.value.members > 50 && config.value.governance === 'consensus') {
    insights.push({
      id: 'scaling',
      title: 'Scaling Issues',
      description: 'Consensus doesn\'t scale well. Consider different governance.',
      icon: ChartBarIcon,
      colorClass: 'text-yellow-400'
    })
  }

  return insights
})

const formatTime = (time: number) => {
  const year = Math.floor(time / 12)
  const month = time % 12
  return `Y${year}M${month}`
}

const applyExperiment = (experiment: Experiment) => {
  Object.assign(config.value, experiment.config)
  resetSimulation()
  logEvent(`Applied experiment: ${experiment.name}`, 'neutral', experiment.icon)
}

const startSimulation = () => {
  if (isRunning.value) return

  isRunning.value = true
  simulationInterval = setInterval(() => {
    stepSimulation()
  }, 1000 / simSpeed.value)
}

const pauseSimulation = () => {
  isRunning.value = false
  if (simulationInterval) {
    clearInterval(simulationInterval)
  }
}

const stepSimulation = () => {
  // Advance time
  state.value.month++
  if (state.value.month >= 12) {
    state.value.month = 0
    state.value.year++
  }
  totalTime++

  // Apply governance effects
  const govEffects = {
    consensus: { trust: 0.5, productivity: -0.3, conflict: -0.2 },
    board: { trust: -0.1, productivity: 0.3, conflict: 0.1 },
    doocracy: { trust: 0, productivity: 0.5, conflict: 0.2 },
    bdfl: { trust: -0.3, productivity: 0.4, conflict: 0.3 }
  }
  const gov = govEffects[config.value.governance]

  // Update metrics based on configuration and events
  const builderEffect = (config.value.builderPercent - 30) * 0.01
  const cocEffect = config.value.cocStrength * 0.005
  const fundingEffect = (config.value.funding - 3000) * 0.001

  // Trust dynamics
  state.value.trust += gov.trust + cocEffect - state.value.conflictLevel * 0.01
  state.value.trust = Math.max(0, Math.min(100, state.value.trust))

  // Productivity dynamics
  state.value.productivity += gov.productivity + builderEffect + (state.value.trust - 50) * 0.01
  state.value.productivity = Math.max(0, Math.min(100, state.value.productivity))

  // Member dynamics
  const memberChange = (state.value.trust - 50) * 0.01 + (state.value.productivity - 50) * 0.005
  state.value.members = Math.max(5, Math.round(state.value.members * (1 + memberChange)))

  // Financial dynamics
  const income = state.value.members * 50 + config.value.funding
  const expenses = 2000 + state.value.members * 30
  state.value.bankAccount += income - expenses
  state.value.bankAccount = Math.max(0, Math.round(state.value.bankAccount))

  // Burnout risk
  if (state.value.members < 10) {
    state.value.burnoutRisk = Math.min(100, state.value.burnoutRisk + 2)
  } else {
    state.value.burnoutRisk = Math.max(0, state.value.burnoutRisk - 1)
  }

  // Conflict dynamics
  state.value.conflictLevel += gov.conflict + (100 - config.value.cocStrength) * 0.001
  state.value.conflictLevel = Math.max(0, Math.min(100, state.value.conflictLevel))

  // Calculate health
  const healthScore = (state.value.trust + state.value.productivity + (100 - state.value.burnoutRisk) + (100 - state.value.conflictLevel)) / 4
  if (healthScore > 70) state.value.health = 'Good'
  else if (healthScore > 50) state.value.health = 'Okay'
  else if (healthScore > 30) state.value.health = 'Poor'
  else state.value.health = 'Critical'

  // Random events
  if (Math.random() < 0.1) {
    generateRandomEvent()
  }

  // Check for failure
  if (state.value.bankAccount === 0) {
    logEvent('Hackerspace closed: Out of money', 'negative', BanknotesIcon)
    pauseSimulation()
  } else if (state.value.members < 5) {
    logEvent('Hackerspace closed: Not enough members', 'negative', UsersIcon)
    pauseSimulation()
  } else if (state.value.trust < 10) {
    logEvent('Hackerspace closed: Community collapsed', 'negative', HeartIcon)
    pauseSimulation()
  }
}

const generateRandomEvent = () => {
  const eventTypes = [
    { message: 'New member joined!', type: 'positive' as const, icon: UserGroupIcon, effect: () => { state.value.members++ } },
    { message: 'Successful workshop held', type: 'positive' as const, icon: AcademicCapIcon, effect: () => { state.value.trust += 5 } },
    { message: 'Equipment donation received', type: 'positive' as const, icon: SparklesIcon, effect: () => { state.value.productivity += 5 } },
    { message: 'Conflict erupted over resources', type: 'negative' as const, icon: FireIcon, effect: () => { state.value.conflictLevel += 10 } },
    { message: 'Key member burned out', type: 'negative' as const, icon: ExclamationTriangleIcon, effect: () => { state.value.burnoutRisk += 15 } },
    { message: 'Rent increased unexpectedly', type: 'negative' as const, icon: BanknotesIcon, effect: () => { state.value.bankAccount -= 1000 } }
  ]

  const event = eventTypes[Math.floor(Math.random() * eventTypes.length)]
  event.effect()
  logEvent(event.message, event.type, event.icon)
}

const logEvent = (message: string, type: 'positive' | 'negative' | 'neutral', icon: any) => {
  events.value.unshift({ time: totalTime, message, type, icon })
  if (events.value.length > 50) events.value.pop()
}

const resetSimulation = () => {
  pauseSimulation()
  totalTime = 0
  state.value = {
    year: 0,
    month: 0,
    members: config.value.members,
    trust: 75,
    productivity: 60,
    bankAccount: 5000,
    health: 'Good',
    burnoutRisk: 20,
    conflictLevel: 10
  }
  events.value = []
  logEvent('Simulation reset', 'neutral', ArrowPathIcon)
}

const drawSandbox = () => {
  const canvas = sandboxCanvas.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Clear
  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const centerX = canvas.width / 2
  const centerY = canvas.height / 2

  // Draw member particles
  const memberCount = Math.min(state.value.members, 100)
  for (let i = 0; i < memberCount; i++) {
    const angle = (i / memberCount) * Math.PI * 2 + Date.now() * 0.0001 * (i % 3 - 1)
    const radius = 80 + Math.sin(i * 0.5 + Date.now() * 0.001) * 30
    const x = centerX + Math.cos(angle) * radius
    const y = centerY + Math.sin(angle) * radius

    // Color based on role
    const isBuilder = i < (memberCount * config.value.builderPercent / 100)
    ctx.fillStyle = isBuilder ? '#fb923c' : '#06b6d4'
    ctx.globalAlpha = 0.6 + Math.sin(Date.now() * 0.002 + i) * 0.2

    ctx.beginPath()
    ctx.arc(x, y, 4 + Math.random() * 2, 0, Math.PI * 2)
    ctx.fill()
  }

  // Draw trust connections (random subset for performance)
  ctx.globalAlpha = state.value.trust / 200
  ctx.strokeStyle = '#06b6d4'
  ctx.lineWidth = 1

  for (let i = 0; i < Math.min(20, memberCount); i++) {
    for (let j = i + 1; j < Math.min(20, memberCount); j++) {
      if (Math.random() < state.value.trust / 100) {
        const angle1 = (i / memberCount) * Math.PI * 2 + Date.now() * 0.0001
        const angle2 = (j / memberCount) * Math.PI * 2 + Date.now() * 0.0001
        const r1 = 80 + Math.sin(i * 0.5 + Date.now() * 0.001) * 30
        const r2 = 80 + Math.sin(j * 0.5 + Date.now() * 0.001) * 30

        ctx.beginPath()
        ctx.moveTo(centerX + Math.cos(angle1) * r1, centerY + Math.sin(angle1) * r1)
        ctx.lineTo(centerX + Math.cos(angle2) * r2, centerY + Math.sin(angle2) * r2)
        ctx.stroke()
      }
    }
  }

  // Draw center (the space)
  ctx.globalAlpha = 1
  ctx.beginPath()
  ctx.arc(centerX, centerY, 40, 0, Math.PI * 2)
  ctx.fillStyle = '#1e293b'
  ctx.fill()

  const healthColors: Record<string, string> = {
    Good: '#10b981',
    Okay: '#fbbf24',
    Poor: '#fb923c',
    Critical: '#ef4444'
  }
  ctx.strokeStyle = healthColors[state.value.health] || '#6b7280'
  ctx.lineWidth = 3
  ctx.stroke()

  // Draw productivity ring
  ctx.beginPath()
  ctx.arc(centerX, centerY, 50, -Math.PI / 2, -Math.PI / 2 + (state.value.productivity / 100) * Math.PI * 2)
  ctx.strokeStyle = '#8b5cf6'
  ctx.lineWidth = 2
  ctx.stroke()

  animationId = requestAnimationFrame(drawSandbox)
}

const updateCanvasSize = () => {
  const container = sandboxCanvas.value?.parentElement
  if (container) {
    const rect = container.getBoundingClientRect()
    canvasSize.value = {
      width: Math.min(600, rect.width - 20),
      height: 400
    }
  }
}

onMounted(() => {
  updateCanvasSize()
  window.addEventListener('resize', updateCanvasSize)
  drawSandbox()
  logEvent('Sandbox initialized', 'neutral', CheckCircleIcon)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateCanvasSize)
  if (animationId) cancelAnimationFrame(animationId)
  if (simulationInterval) clearInterval(simulationInterval)
})

// Update simulation speed when changed
watch(simSpeed, () => {
  if (isRunning.value) {
    pauseSimulation()
    startSimulation()
  }
})
</script>

<style scoped>
.config-panel {
  @apply bg-dark-900 p-4 rounded-lg mb-4;
}

.config-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4;
}

.config-item {
  @apply flex flex-col gap-2;
}

.config-label {
  @apply flex items-center gap-2 text-sm font-medium;
}

.config-slider {
  @apply w-full;
}

.config-select {
  @apply bg-dark-700 px-3 py-2 rounded text-sm;
}

.config-value {
  @apply text-xs text-gray-500 font-mono;
}

.sandbox-viz {
  @apply bg-dark-900 rounded-lg p-2 mb-4 flex items-center justify-center;
}

.controls-row {
  @apply flex gap-2 mb-4 flex-wrap;
}

.btn-action {
  @apply flex-1 px-3 py-2 bg-dark-700 rounded text-xs sm:text-sm;
  @apply hover:bg-dark-600 transition-colors disabled:opacity-50;
  @apply flex items-center justify-center;
}

.time-control {
  @apply bg-dark-900 p-3 rounded-lg mb-4;
}

.speed-buttons {
  @apply flex gap-2 mt-2;
}

.speed-btn {
  @apply px-3 py-1 bg-dark-700 rounded text-xs;
  @apply hover:bg-dark-600 transition-colors;
}

.speed-btn.active {
  @apply bg-cyan-900 border border-cyan-400;
}

.stats-dashboard {
  @apply grid grid-cols-2 md:grid-cols-3 gap-3 mb-4;
}

.stat-card {
  @apply bg-dark-700 p-3 rounded flex items-center gap-3;
}

.stat-value {
  @apply text-lg font-bold;
}

.stat-label {
  @apply text-xs text-gray-500 uppercase;
}

.event-log {
  @apply bg-dark-900 rounded-lg p-4 mb-4 max-h-48 overflow-y-auto;
}

.log-entry {
  @apply py-1 border-b border-gray-800 last:border-0;
}

.log-entry.positive { @apply text-cyan-400; }
.log-entry.negative { @apply text-red-400; }
.log-entry.neutral { @apply text-yellow-400; }

.insights-panel {
  @apply bg-dark-900 p-4 rounded-lg mb-4;
}

.insight-grid {
  @apply space-y-3;
}

.insight-item {
  @apply flex gap-3 items-start;
}

.experiments {
  @apply bg-dark-900 p-4 rounded-lg;
}

.experiment-grid {
  @apply grid grid-cols-2 md:grid-cols-4 gap-3;
}

.experiment-card {
  @apply bg-dark-700 p-3 rounded text-center cursor-pointer;
  @apply hover:bg-dark-600 transition-colors;
}

.experiment-card h5 {
  @apply text-sm font-bold mb-1;
}

.lesson-list {
  @apply space-y-3 my-6;
}

.lesson-item {
  @apply flex gap-3 items-start bg-dark-700 p-3 rounded;
}

.lesson-item strong {
  @apply text-sm text-gray-200;
}

.takeaway-grid {
  @apply grid grid-cols-2 md:grid-cols-4 gap-4;
}

.takeaway-card {
  @apply bg-dark-700 p-4 rounded-lg text-center;
}

.takeaway-card h4 {
  @apply font-bold text-sm mb-2;
}
</style>