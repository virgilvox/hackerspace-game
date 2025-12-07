<template>
  <div class="chapter">
    <div class="chapter-header">
      <span class="chapter-number">Chapter 6</span>
      <h2 class="chapter-title">Governance Models</h2>
    </div>

    <div class="prose">
      <p>
        Every hackerspace needs to make decisions. But how? Let's explore different
        governance models by <span class="highlight">actually trying them</span>.
      </p>

      <div class="quote-block">
        <p>
          "The game defines what the players do. Your governance model shapes your community's culture."
        </p>
      </div>
    </div>

    <div class="sim-container">
      <div class="sim-title">Governance Laboratory</div>

      <p class="text-sm text-gray-400 mb-4">
        A proposal needs approval. Watch how different governance models handle it.
        Place your bet: which model will decide fastest? Which will create most buy-in?
      </p>

      <!-- Governance Model Selector -->
      <div class="model-selector">
        <button
          v-for="model in governanceModels"
          :key="model.id"
          @click="selectModel(model)"
          class="model-btn"
          :class="selectedModel?.id === model.id ? 'active' : ''"
        >
          <component :is="model.icon" class="w-4 h-4" />
          <span>{{ model.name }}</span>
        </button>
      </div>

      <div class="model-description">
        <h4 class="text-cyan-400 font-bold mb-2">{{ selectedModel.name }}</h4>
        <p class="text-xs text-gray-400">{{ selectedModel.description }}</p>
      </div>

      <!-- Current Proposal -->
      <div class="proposal-card">
        <div class="proposal-header">
          <CurrencyDollarIcon class="w-5 h-5 text-green-400" />
          <div class="proposal-title">{{ currentProposal.title }}</div>
        </div>
        <p class="text-sm text-gray-300">{{ currentProposal.description }}</p>
        <div class="proposal-cost">Cost: ${{ currentProposal.cost }}</div>
      </div>

      <!-- Voting Visualization -->
      <div class="voting-viz">
        <canvas ref="votingCanvas" :width="canvasSize.width" :height="canvasSize.height"></canvas>
      </div>

      <!-- Member Opinions -->
      <div class="members-grid">
        <div
          v-for="member in members"
          :key="member.id"
          class="member-card"
          :class="getMemberClass(member)"
        >
          <component :is="member.icon" class="w-4 h-4" />
          <div class="member-name">{{ member.name }}</div>
          <div class="member-vote">
            <CheckIcon v-if="member.vote === 'yes'" class="w-3 h-3 text-green-400" />
            <XMarkIcon v-else-if="member.vote === 'no'" class="w-3 h-3 text-red-400" />
            <MinusIcon v-else-if="member.vote === 'abstain'" class="w-3 h-3 text-gray-500" />
            <QuestionMarkCircleIcon v-else class="w-3 h-3 text-gray-600" />
          </div>
        </div>
      </div>

      <!-- Voting Progress -->
      <div class="vote-bar">
        <div class="vote-segment yes" :style="{width: votePercentages.yes + '%'}">
          {{ votePercentages.yesCount }}
        </div>
        <div class="vote-segment no" :style="{width: votePercentages.no + '%'}">
          {{ votePercentages.noCount }}
        </div>
        <div class="vote-segment abstain" :style="{width: votePercentages.abstain + '%'}">
          {{ votePercentages.abstainCount }}
        </div>
      </div>

      <div class="vote-labels">
        <span class="text-green-400">Yes: {{ votePercentages.yesCount }}</span>
        <span class="text-red-400">No: {{ votePercentages.noCount }}</span>
        <span class="text-gray-500">Abstain: {{ votePercentages.abstainCount }}</span>
      </div>

      <!-- Controls -->
      <div class="controls-row">
        <button @click="simulateVoting" class="btn-action" :disabled="isSimulating">
          <PlayIcon v-if="!isSimulating" class="w-4 h-4 inline mr-1" />
          <PauseIcon v-else class="w-4 h-4 inline mr-1" />
          {{ isSimulating ? 'Simulating...' : 'Run Vote' }}
        </button>
        <button @click="newProposal" class="btn-action">
          <ArrowPathIcon class="w-4 h-4 inline mr-1" />
          New Proposal
        </button>
      </div>

      <!-- Results -->
      <div class="results-grid">
        <div class="result-card">
          <ClockIcon class="w-4 h-4 text-blue-400" />
          <div class="result-value">Week {{ weeksPassed }}</div>
          <div class="result-label">Time Taken</div>
        </div>
        <div class="result-card">
          <UserGroupIcon class="w-4 h-4 text-purple-400" />
          <div class="result-value">{{ satisfaction }}%</div>
          <div class="result-label">Satisfaction</div>
        </div>
        <div class="result-card">
          <CheckCircleIcon class="w-4 h-4" :class="decision ? 'text-green-400' : 'text-gray-500'" />
          <div class="result-value">{{ decision || 'Pending' }}</div>
          <div class="result-label">Decision</div>
        </div>
      </div>

      <div class="event-log">
        <div v-for="(event, i) in events.slice(0, 5)" :key="i" class="log-entry" :class="event.type">
          <component :is="event.icon" class="w-3 h-3 inline mr-1" />
          {{ event.message }}
        </div>
      </div>

      <div class="insight-box" v-if="simulationComplete">
        <p>
          <strong>{{ selectedModel.name }} Result:</strong> {{ getModelInsight() }}
        </p>
      </div>
    </div>

    <div class="prose mt-8">
      <h3 class="text-orange-400 text-xl mb-4">Model Comparison</h3>

      <div class="comparison-table">
        <div class="comparison-header">
          <div></div>
          <div class="text-center">Speed</div>
          <div class="text-center">Buy-in</div>
          <div class="text-center">Scalability</div>
        </div>
        <div v-for="model in governanceModels" :key="model.id" class="comparison-row">
          <div class="model-name">
            <component :is="model.icon" class="w-4 h-4 inline mr-1" />
            {{ model.name }}
          </div>
          <div class="rating">
            <div class="rating-bar">
              <div class="rating-fill" :style="{width: model.speed * 20 + '%'}" :class="`rating-${model.speed}`"></div>
            </div>
          </div>
          <div class="rating">
            <div class="rating-bar">
              <div class="rating-fill" :style="{width: model.buyIn * 20 + '%'}" :class="`rating-${model.buyIn}`"></div>
            </div>
          </div>
          <div class="rating">
            <div class="rating-bar">
              <div class="rating-fill" :style="{width: model.scalability * 20 + '%'}" :class="`rating-${model.scalability}`"></div>
            </div>
          </div>
        </div>
      </div>

      <h3 class="text-orange-400 text-xl mb-4 mt-8">Real-World Examples</h3>

      <div class="examples-grid">
        <div class="example-card">
          <UsersIcon class="w-6 h-6 text-cyan-400 mb-2" />
          <h4>Consensus: Noisebridge</h4>
          <p class="text-xs text-gray-400">
            Anyone can block. Leads to deep discussion but can be slow.
            Works because of strong "excellence" culture.
          </p>
        </div>

        <div class="example-card">
          <BuildingOfficeIcon class="w-6 h-6 text-purple-400 mb-2" />
          <h4>Board: NYC Resistor</h4>
          <p class="text-xs text-gray-400">
            Elected board makes decisions. Efficient but requires trust.
            Members vote yearly on board composition.
          </p>
        </div>

        <div class="example-card">
          <WrenchScrewdriverIcon class="w-6 h-6 text-orange-400 mb-2" />
          <h4>Do-ocracy: Hackerspace Gent</h4>
          <p class="text-xs text-gray-400">
            Those who do, decide. Fast and empowering but can lead to
            conflicts when interests clash.
          </p>
        </div>

        <div class="example-card">
          <UserIcon class="w-6 h-6 text-red-400 mb-2" />
          <h4>BDFL: Early Linux</h4>
          <p class="text-xs text-gray-400">
            Benevolent Dictator For Life. Ultra-fast decisions but
            entirely dependent on one person's wisdom.
          </p>
        </div>
      </div>

      <div class="quote-block mt-8">
        <p>
          "There's no perfect governance model. The best one depends on your community's
          size, culture, and goals. Most successful spaces evolve their governance
          as they grow."
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  UsersIcon,
  BuildingOfficeIcon,
  WrenchScrewdriverIcon,
  UserIcon,
  PlayIcon,
  PauseIcon,
  ArrowPathIcon,
  ClockIcon,
  UserGroupIcon,
  CheckCircleIcon,
  CurrencyDollarIcon,
  CheckIcon,
  XMarkIcon,
  MinusIcon,
  QuestionMarkCircleIcon,
  ChatBubbleLeftRightIcon,
  BoltIcon,
  AcademicCapIcon
} from '@heroicons/vue/24/outline'

interface GovernanceModel {
  id: string
  name: string
  icon: any
  description: string
  speed: number // 1-5
  buyIn: number // 1-5
  scalability: number // 1-5
  decisionLogic: (votes: VoteCount) => string | null
  votingPattern: (member: Member, week: number) => void
}

interface Member {
  id: number
  name: string
  icon: any
  archetype: 'builder' | 'talker' | 'organizer'
  opinion: number // -1 to 1
  vote: 'yes' | 'no' | 'abstain' | null
  hasSpoken: boolean
}

interface VoteCount {
  yes: number
  no: number
  abstain: number
  total: number
}

interface Proposal {
  title: string
  description: string
  cost: number
}

const proposals: Proposal[] = [
  { title: "Buy CNC Router", description: "Professional-grade CNC for woodworking projects", cost: 5000 },
  { title: "Host Maker Faire", description: "Organize a community event showcasing projects", cost: 2000 },
  { title: "Expand Workshop", description: "Rent adjacent space to double our size", cost: 10000 },
  { title: "Solar Panel Installation", description: "Go green with rooftop solar", cost: 15000 },
  { title: "Member Storage System", description: "Build secure storage lockers for members", cost: 3000 }
]

const governanceModels: GovernanceModel[] = [
  {
    id: 'consensus',
    name: 'Consensus',
    icon: UsersIcon,
    description: 'Everyone must agree (or not block). Democratic but slow. Works for small groups.',
    speed: 1,
    buyIn: 5,
    scalability: 1,
    decisionLogic: (votes) => {
      if (votes.no > 0) return 'Blocked'
      if (votes.yes + votes.abstain === votes.total) return 'Approved'
      return null
    },
    votingPattern: (member, week) => {
      // Consensus takes time for discussion
      if (week < 2) {
        member.hasSpoken = Math.random() < 0.3
      } else {
        if (!member.vote) {
          if (member.opinion > 0.3) member.vote = 'yes'
          else if (member.opinion < -0.3) member.vote = 'no'
          else member.vote = 'abstain'
        }
      }
    }
  },
  {
    id: 'board',
    name: 'Board',
    icon: BuildingOfficeIcon,
    description: 'Elected board decides. Efficient but can feel disconnected from members.',
    speed: 4,
    buyIn: 3,
    scalability: 4,
    decisionLogic: (votes) => {
      // Only board members vote (first 5)
      if (votes.yes > 2) return 'Approved'
      if (votes.no > 2) return 'Rejected'
      return null
    },
    votingPattern: (member, week) => {
      if (member.id < 5) { // Board members
        if (week >= 1) {
          if (member.opinion > 0) member.vote = 'yes'
          else if (member.opinion < 0) member.vote = 'no'
          else member.vote = 'abstain'
        }
      }
    }
  },
  {
    id: 'doocracy',
    name: 'Pure Do-ocracy',
    icon: WrenchScrewdriverIcon,
    description: 'Whoever does the work decides. Fast but can lack coordination.',
    speed: 5,
    buyIn: 2,
    scalability: 3,
    decisionLogic: (votes) => {
      // First person to act decides
      if (votes.yes > 0) return 'Done!'
      if (votes.total > 8) return 'No one acted'
      return null
    },
    votingPattern: (member, week) => {
      // Builders act quickly, others might not
      if (member.archetype === 'builder' && member.opinion > 0.5) {
        member.vote = 'yes'
      } else if (week > 2) {
        member.vote = 'abstain'
      }
    }
  },
  {
    id: 'bdfl',
    name: 'BDFL',
    icon: UserIcon,
    description: 'Benevolent Dictator For Life. One person decides everything. Fast but risky.',
    speed: 5,
    buyIn: 1,
    scalability: 2,
    decisionLogic: (votes) => {
      // Only the BDFL (member 0) decides
      if (votes.yes === 1) return 'Decreed!'
      if (votes.no === 1) return 'Vetoed!'
      return null
    },
    votingPattern: (member, week) => {
      if (member.id === 0) { // BDFL
        if (member.opinion > 0) member.vote = 'yes'
        else member.vote = 'no'
      }
    }
  }
]

const votingCanvas = ref<HTMLCanvasElement>()
const canvasSize = ref({ width: 400, height: 200 })
const selectedModel = ref<GovernanceModel>(governanceModels[0])
const currentProposal = ref<Proposal>(proposals[0])
const members = ref<Member[]>([])
const weeksPassed = ref(0)
const satisfaction = ref(0)
const decision = ref<string | null>(null)
const isSimulating = ref(false)
const simulationComplete = ref(false)
const events = ref<{message: string, type: string, icon: any}[]>([])
let animationId: number
let simulationInterval: NodeJS.Timeout

const votePercentages = computed(() => {
  const votes = members.value.reduce((acc, m) => {
    if (m.vote === 'yes') acc.yes++
    else if (m.vote === 'no') acc.no++
    else if (m.vote === 'abstain') acc.abstain++
    return acc
  }, { yes: 0, no: 0, abstain: 0 })

  const total = Math.max(1, votes.yes + votes.no + votes.abstain)
  return {
    yes: (votes.yes / total) * 100,
    no: (votes.no / total) * 100,
    abstain: (votes.abstain / total) * 100,
    yesCount: votes.yes,
    noCount: votes.no,
    abstainCount: votes.abstain
  }
})

const getMemberClass = (member: Member) => {
  const classes = []
  if (member.vote) classes.push('has-voted')
  if (member.hasSpoken) classes.push('speaking')
  return classes.join(' ')
}

const initMembers = () => {
  members.value = [
    { id: 0, name: 'Alice', icon: WrenchScrewdriverIcon, archetype: 'builder', opinion: 0, vote: null, hasSpoken: false },
    { id: 1, name: 'Bob', icon: ChatBubbleLeftRightIcon, archetype: 'talker', opinion: 0, vote: null, hasSpoken: false },
    { id: 2, name: 'Carol', icon: AcademicCapIcon, archetype: 'organizer', opinion: 0, vote: null, hasSpoken: false },
    { id: 3, name: 'Dave', icon: WrenchScrewdriverIcon, archetype: 'builder', opinion: 0, vote: null, hasSpoken: false },
    { id: 4, name: 'Eve', icon: ChatBubbleLeftRightIcon, archetype: 'talker', opinion: 0, vote: null, hasSpoken: false },
    { id: 5, name: 'Frank', icon: BoltIcon, archetype: 'builder', opinion: 0, vote: null, hasSpoken: false },
    { id: 6, name: 'Grace', icon: AcademicCapIcon, archetype: 'organizer', opinion: 0, vote: null, hasSpoken: false },
    { id: 7, name: 'Hank', icon: WrenchScrewdriverIcon, archetype: 'builder', opinion: 0, vote: null, hasSpoken: false },
    { id: 8, name: 'Ivy', icon: ChatBubbleLeftRightIcon, archetype: 'talker', opinion: 0, vote: null, hasSpoken: false },
    { id: 9, name: 'Jack', icon: BoltIcon, archetype: 'builder', opinion: 0, vote: null, hasSpoken: false },
    { id: 10, name: 'Kate', icon: AcademicCapIcon, archetype: 'organizer', opinion: 0, vote: null, hasSpoken: false },
    { id: 11, name: 'Leo', icon: ChatBubbleLeftRightIcon, archetype: 'talker', opinion: 0, vote: null, hasSpoken: false }
  ]

  // Generate random opinions based on archetype
  members.value.forEach(member => {
    const proposalAppeal = currentProposal.value.cost < 5000 ? 0.2 : -0.1
    const archetypeBonus = member.archetype === 'builder' ? 0.3 :
                          member.archetype === 'organizer' ? -0.2 : 0
    member.opinion = Math.max(-1, Math.min(1, (Math.random() - 0.5) + proposalAppeal + archetypeBonus))
  })
}

const selectModel = (model: GovernanceModel) => {
  selectedModel.value = model
  resetSimulation()
  logEvent(`Selected ${model.name} governance`, 'neutral', model.icon)
}

const simulateVoting = () => {
  if (isSimulating.value) return

  isSimulating.value = true
  simulationComplete.value = false

  simulationInterval = setInterval(() => {
    weeksPassed.value++

    // Apply voting pattern
    members.value.forEach(member => {
      selectedModel.value.votingPattern(member, weeksPassed.value)
    })

    // Check for decision
    const votes: VoteCount = {
      yes: members.value.filter(m => m.vote === 'yes').length,
      no: members.value.filter(m => m.vote === 'no').length,
      abstain: members.value.filter(m => m.vote === 'abstain').length,
      total: members.value.length
    }

    const result = selectedModel.value.decisionLogic(votes)
    if (result || weeksPassed.value > 10) {
      decision.value = result || 'Timed out'
      calculateSatisfaction()
      isSimulating.value = false
      simulationComplete.value = true
      clearInterval(simulationInterval)
      logEvent(`Decision: ${decision.value}`, result?.includes('pprove') || result?.includes('Done') || result?.includes('Decree') ? 'positive' : 'negative', CheckCircleIcon)
    }
  }, 500)
}

const calculateSatisfaction = () => {
  let satisfied = 0
  members.value.forEach(member => {
    if (decision.value?.includes('pprove') || decision.value?.includes('Done') || decision.value?.includes('Decree')) {
      if (member.opinion > 0) satisfied++
    } else {
      if (member.opinion <= 0) satisfied++
    }
  })
  satisfaction.value = Math.round((satisfied / members.value.length) * 100)
}

const getModelInsight = () => {
  const model = selectedModel.value.id
  const sat = satisfaction.value
  const weeks = weeksPassed.value

  if (model === 'consensus') {
    if (sat > 80) return "High buy-in achieved, but it took time. Everyone feels heard."
    return "Consensus struggled. One blocker can stop everything."
  } else if (model === 'board') {
    if (weeks < 3) return "Quick decision, but some members feel disconnected from the process."
    return "Board governance is efficient but can create insider/outsider dynamics."
  } else if (model === 'doocracy') {
    if (decision.value === 'Done!') return "Someone just did it! Fast but might lack community input."
    return "No one took initiative. Do-ocracy fails without motivated doers."
  } else if (model === 'bdfl') {
    if (sat < 50) return "Fast decision but many disagree. Risk of community split."
    return "The dictator decided quickly. Works until they make unpopular choices."
  }
  return ""
}

const newProposal = () => {
  currentProposal.value = proposals[Math.floor(Math.random() * proposals.length)]
  resetSimulation()
  logEvent(`New proposal: ${currentProposal.value.title}`, 'neutral', CurrencyDollarIcon)
}

const resetSimulation = () => {
  weeksPassed.value = 0
  satisfaction.value = 0
  decision.value = null
  isSimulating.value = false
  simulationComplete.value = false
  if (simulationInterval) clearInterval(simulationInterval)
  initMembers()
}

const logEvent = (message: string, type: string, icon: any) => {
  events.value.unshift({ message, type, icon })
  if (events.value.length > 20) events.value.pop()
}

const draw = () => {
  const canvas = votingCanvas.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Clear
  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Draw voting visualization based on model
  const centerX = canvas.width / 2
  const centerY = canvas.height / 2

  if (selectedModel.value.id === 'consensus') {
    // Circle formation for consensus
    members.value.forEach((member, i) => {
      const angle = (i / members.value.length) * Math.PI * 2
      const radius = 70
      const x = centerX + Math.cos(angle) * radius
      const y = centerY + Math.sin(angle) * radius

      // Draw member
      ctx.fillStyle = member.vote === 'yes' ? '#10b981' :
                     member.vote === 'no' ? '#ef4444' :
                     member.vote === 'abstain' ? '#6b7280' : '#1e293b'
      ctx.strokeStyle = member.hasSpoken ? '#06b6d4' : '#374151'
      ctx.lineWidth = member.hasSpoken ? 3 : 1

      ctx.beginPath()
      ctx.arc(x, y, 8, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    })
  } else if (selectedModel.value.id === 'board') {
    // Hierarchy for board
    const boardMembers = members.value.slice(0, 5)
    const regularMembers = members.value.slice(5)

    // Draw board
    boardMembers.forEach((member, i) => {
      const x = (canvas.width / 6) * (i + 1)
      const y = 50

      ctx.fillStyle = member.vote === 'yes' ? '#10b981' :
                     member.vote === 'no' ? '#ef4444' :
                     member.vote === 'abstain' ? '#6b7280' : '#1e293b'
      ctx.strokeStyle = '#fbbf24'
      ctx.lineWidth = 2

      ctx.beginPath()
      ctx.arc(x, y, 10, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    })

    // Draw regular members
    regularMembers.forEach((member, i) => {
      const x = (canvas.width / 8) * (i + 1)
      const y = 120

      ctx.fillStyle = '#374151'
      ctx.strokeStyle = '#1e293b'
      ctx.lineWidth = 1

      ctx.beginPath()
      ctx.arc(x, y, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    })
  } else if (selectedModel.value.id === 'doocracy') {
    // Scattered for do-ocracy
    members.value.forEach((member, i) => {
      const x = 30 + (i % 4) * 90 + Math.random() * 30
      const y = 30 + Math.floor(i / 4) * 50 + Math.random() * 20

      const size = member.archetype === 'builder' ? 10 : 6

      ctx.fillStyle = member.vote === 'yes' ? '#10b981' :
                     member.vote === 'abstain' ? '#6b7280' : '#1e293b'
      ctx.strokeStyle = member.archetype === 'builder' ? '#fb923c' : '#374151'
      ctx.lineWidth = member.archetype === 'builder' ? 2 : 1

      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    })
  } else if (selectedModel.value.id === 'bdfl') {
    // Star formation with BDFL in center
    const bdfl = members.value[0]

    // Draw BDFL
    ctx.fillStyle = bdfl.vote === 'yes' ? '#10b981' :
                   bdfl.vote === 'no' ? '#ef4444' : '#1e293b'
    ctx.strokeStyle = '#ef4444'
    ctx.lineWidth = 3

    ctx.beginPath()
    ctx.arc(centerX, centerY, 15, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()

    // Draw others around
    members.value.slice(1).forEach((member, i) => {
      const angle = (i / (members.value.length - 1)) * Math.PI * 2
      const radius = 70
      const x = centerX + Math.cos(angle) * radius
      const y = centerY + Math.sin(angle) * radius

      ctx.fillStyle = '#374151'
      ctx.strokeStyle = '#1e293b'
      ctx.lineWidth = 1

      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    })
  }

  animationId = requestAnimationFrame(draw)
}

const updateCanvasSize = () => {
  const container = votingCanvas.value?.parentElement
  if (container) {
    const rect = container.getBoundingClientRect()
    canvasSize.value = {
      width: Math.min(600, rect.width - 20),
      height: 200
    }
  }
}

onMounted(() => {
  updateCanvasSize()
  window.addEventListener('resize', updateCanvasSize)
  initMembers()
  draw()
  logEvent('Governance laboratory initialized', 'neutral', CheckCircleIcon)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateCanvasSize)
  if (animationId) cancelAnimationFrame(animationId)
  if (simulationInterval) clearInterval(simulationInterval)
})
</script>

<style scoped>
.model-selector {
  @apply grid grid-cols-2 md:grid-cols-4 gap-2 mb-4;
}

.model-btn {
  @apply flex flex-col items-center gap-1 p-3 bg-dark-700 rounded text-xs;
  @apply hover:bg-dark-600 transition-colors cursor-pointer;
}

.model-btn.active {
  @apply bg-cyan-900 border border-cyan-400;
}

.model-description {
  @apply bg-dark-900 p-3 rounded mb-4;
}

.proposal-card {
  @apply bg-dark-700 p-4 rounded-lg mb-4;
}

.proposal-header {
  @apply flex items-center gap-2 mb-2;
}

.proposal-title {
  @apply font-bold text-lg;
}

.proposal-cost {
  @apply text-xs text-gray-500 mt-2;
}

.voting-viz {
  @apply bg-dark-900 rounded-lg p-2 mb-4 flex items-center justify-center;
}

.members-grid {
  @apply grid grid-cols-3 md:grid-cols-4 gap-2 mb-4;
}

.member-card {
  @apply bg-dark-700 p-2 rounded flex flex-col items-center gap-1 text-xs;
  @apply transition-all duration-300;
}

.member-card.has-voted {
  @apply bg-dark-600;
}

.member-card.speaking {
  @apply ring-2 ring-cyan-400;
}

.member-name {
  @apply text-xs text-gray-400;
}

.member-vote {
  @apply mt-1;
}

.vote-bar {
  @apply flex h-8 bg-dark-900 rounded overflow-hidden mb-2;
}

.vote-segment {
  @apply flex items-center justify-center text-xs font-bold transition-all duration-500;
}

.vote-segment.yes { @apply bg-green-600; }
.vote-segment.no { @apply bg-red-600; }
.vote-segment.abstain { @apply bg-gray-600; }

.vote-labels {
  @apply flex justify-center gap-4 text-xs mb-4;
}

.controls-row {
  @apply flex gap-2 mb-4;
}

.btn-action {
  @apply flex-1 px-3 py-2 bg-dark-700 rounded text-xs sm:text-sm;
  @apply hover:bg-dark-600 transition-colors disabled:opacity-50;
  @apply flex items-center justify-center;
}

.results-grid {
  @apply grid grid-cols-3 gap-2 mb-4;
}

.result-card {
  @apply bg-dark-700 p-3 rounded flex flex-col items-center gap-1;
}

.result-value {
  @apply text-lg font-bold;
}

.result-label {
  @apply text-xs text-gray-500 uppercase;
}

.event-log {
  @apply bg-dark-900 rounded p-3 mb-4 max-h-32 overflow-y-auto;
}

.log-entry {
  @apply text-xs py-1 border-b border-gray-800 last:border-0 flex items-center;
}

.log-entry.positive { @apply text-cyan-400; }
.log-entry.negative { @apply text-red-400; }
.log-entry.neutral { @apply text-yellow-400; }

.comparison-table {
  @apply bg-dark-700 rounded-lg overflow-hidden mb-6;
}

.comparison-header {
  @apply grid grid-cols-4 gap-2 p-3 bg-dark-800 text-xs font-bold text-gray-400;
}

.comparison-row {
  @apply grid grid-cols-4 gap-2 p-3 border-b border-dark-800 last:border-0;
}

.model-name {
  @apply text-sm font-medium;
}

.rating {
  @apply flex items-center justify-center;
}

.rating-bar {
  @apply w-full h-2 bg-dark-900 rounded overflow-hidden;
}

.rating-fill {
  @apply h-full transition-all duration-500;
}

.rating-1 { @apply bg-red-500; }
.rating-2 { @apply bg-orange-500; }
.rating-3 { @apply bg-yellow-500; }
.rating-4 { @apply bg-green-500; }
.rating-5 { @apply bg-cyan-500; }

.examples-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4;
}

.example-card {
  @apply bg-dark-700 p-4 rounded-lg;
}

.example-card h4 {
  @apply font-bold text-sm mb-2;
}
</style>