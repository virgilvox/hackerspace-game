<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-4xl font-mono font-bold gradient-text mb-4">Full Simulation</h1>
      <p class="text-gray-400">Configure and run a complete hackerspace simulation</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="sim-container h-[600px]" ref="sceneContainer"></div>

        <div class="mt-6 flex flex-wrap gap-4">
          <button @click="startSimulation" :disabled="isRunning" class="btn-primary">
            <PlayIcon class="w-5 h-5 inline mr-2" />
            Start
          </button>
          <button @click="pauseSimulation" :disabled="!isRunning" class="btn-secondary">
            <PauseIcon class="w-5 h-5 inline mr-2" />
            Pause
          </button>
          <button @click="resetSimulation" class="btn-secondary">
            <ArrowPathIcon class="w-5 h-5 inline mr-2" />
            Reset
          </button>
          <button @click="triggerEvent('growth')" class="btn-secondary">
            <ArrowTrendingUpIcon class="w-5 h-5 inline mr-2" />
            Growth Event
          </button>
          <button @click="triggerEvent('conflict')" class="btn-secondary">
            <BoltIcon class="w-5 h-5 inline mr-2" />
            Conflict Event
          </button>
        </div>

        <div class="mt-6">
          <div class="bg-dark-700 rounded-lg p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="font-mono text-sm text-gray-400">Simulation Time</span>
              <span class="font-mono text-cyan-400">Year {{ currentYear }}, Month {{ currentMonth }}</span>
            </div>
            <div class="meter-bar">
              <div class="meter-fill bg-gradient-to-r from-orange-500 to-cyan-400" :style="{width: timeProgress + '%'}"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <SimulationConfig @update="updateConfig" />
        <SimulationStats :stats="stats" />
        <EventLog :events="events" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import {
  PlayIcon,
  PauseIcon,
  ArrowPathIcon,
  ArrowTrendingUpIcon,
  BoltIcon
} from '@heroicons/vue/24/outline'
import { SceneManager } from '@/lib/three/SceneManager'
import { MemberVisualizer } from '@/lib/three/MemberVisualizer'
import { useMembersStore } from '@/stores/members'
import SimulationConfig from '@/components/simulation/SimulationConfig.vue'
import SimulationStats from '@/components/simulation/SimulationStats.vue'
import EventLog from '@/components/simulation/EventLog.vue'

const sceneContainer = ref<HTMLElement>()
const membersStore = useMembersStore()

let sceneManager: SceneManager | null = null
let memberVisualizer: MemberVisualizer | null = null

const isRunning = ref(false)
const currentYear = ref(0)
const currentMonth = ref(1)
const timeProgress = computed(() => ((currentYear.value * 12 + currentMonth.value) / 60) * 100)

const stats = ref({
  members: 15,
  trust: 75,
  productivity: 60,
  conflictLevel: 'Low',
  health: 'Good',
  funds: 25000
})

const events = ref<Array<{id: string, message: string, type: 'positive' | 'negative' | 'neutral', timestamp: Date}>>([])

const config = ref({
  governance: 'board',
  memberCount: 15,
  builderRatio: 30,
  cocStrength: 50
})

onMounted(() => {
  if (!sceneContainer.value) return

  sceneManager = new SceneManager(sceneContainer.value)
  memberVisualizer = new MemberVisualizer()
  sceneManager.addObject(memberVisualizer.getGroup())

  membersStore.initializeDefault()

  membersStore.members.forEach(member => {
    memberVisualizer?.createMemberMesh(member)
  })

  sceneManager.start()

  addEvent('Hackerspace simulation initialized', 'neutral')
})

onUnmounted(() => {
  if (memberVisualizer) {
    memberVisualizer.dispose()
  }
  if (sceneManager) {
    sceneManager.dispose()
  }
})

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
    members: 15,
    trust: 75,
    productivity: 60,
    conflictLevel: 'Low',
    health: 'Good',
    funds: 25000
  }
  events.value = []
  addEvent('Simulation reset', 'neutral')
}

const simulationLoop = () => {
  if (!isRunning.value) return

  currentMonth.value++
  if (currentMonth.value > 12) {
    currentMonth.value = 1
    currentYear.value++
  }

  updateStats()
  checkForEvents()

  setTimeout(simulationLoop, 1000)
}

const updateStats = () => {
  const variance = Math.random() * 10 - 5

  stats.value.trust = Math.max(0, Math.min(100, stats.value.trust + variance * 0.5))
  stats.value.productivity = Math.max(0, Math.min(100, stats.value.productivity + variance * 0.3))
  stats.value.funds += Math.floor((stats.value.members * 50) - 2000 + Math.random() * 1000)

  if (stats.value.trust < 30) stats.value.health = 'Critical'
  else if (stats.value.trust < 50) stats.value.health = 'Poor'
  else if (stats.value.trust < 70) stats.value.health = 'Fair'
  else stats.value.health = 'Good'

  const conflictValue = 100 - stats.value.trust + Math.random() * 20
  if (conflictValue > 70) stats.value.conflictLevel = 'High'
  else if (conflictValue > 40) stats.value.conflictLevel = 'Medium'
  else stats.value.conflictLevel = 'Low'
}

const checkForEvents = () => {
  const eventChance = Math.random()

  if (eventChance < 0.1) {
    const newMemberType = ['builder', 'talker', 'lurker', 'newbie'][Math.floor(Math.random() * 4)] as any
    stats.value.members++
    addEvent(`New ${newMemberType} joined the space`, 'positive')
  } else if (eventChance < 0.15 && stats.value.conflictLevel === 'High') {
    stats.value.members = Math.max(5, stats.value.members - 1)
    addEvent('Member left due to conflict', 'negative')
  } else if (eventChance < 0.2) {
    const projectSuccess = Math.random() > 0.5
    if (projectSuccess) {
      stats.value.productivity += 5
      addEvent('Community project completed successfully', 'positive')
    } else {
      stats.value.trust -= 3
      addEvent('Project failed due to lack of coordination', 'negative')
    }
  }
}

const triggerEvent = (type: string) => {
  switch(type) {
    case 'growth':
      stats.value.members += Math.floor(Math.random() * 5) + 3
      stats.value.funds += 5000
      addEvent('Growth spurt: New members and funding received', 'positive')
      break
    case 'conflict':
      stats.value.trust -= 15
      stats.value.conflictLevel = 'High'
      addEvent('Major conflict erupted in the community', 'negative')
      break
  }
}

const updateConfig = (newConfig: typeof config.value) => {
  config.value = newConfig
  addEvent(`Configuration updated: ${newConfig.governance} governance`, 'neutral')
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
</script>