<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-4xl font-mono font-bold gradient-text mb-4">Governance Models</h1>
      <p class="text-gray-400">Compare different decision-making structures and their impacts</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <GovernanceModelCard
        v-for="model in governanceModels"
        :key="model.id"
        :model="model"
        :active="selectedModel === model.id"
        @select="selectModel(model.id)"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="card">
        <h2 class="text-xl font-mono font-bold mb-4">Proposal Simulation</h2>

        <div class="bg-dark-900 rounded p-4 mb-4">
          <h3 class="font-mono text-sm text-gray-400 mb-2">Current Proposal</h3>
          <p class="text-cyan-400">{{ currentProposal }}</p>
        </div>

        <div class="space-y-4 mb-6">
          <div>
            <div class="flex justify-between text-sm font-mono mb-2">
              <span class="text-green-400">Yes: {{ votes.yes }}</span>
              <span class="text-gray-400">Abstain: {{ votes.abstain }}</span>
              <span class="text-red-400">No: {{ votes.no }}</span>
            </div>
            <div class="meter-bar flex">
              <div class="bg-green-400 transition-all duration-500" :style="{width: votePercentages.yes + '%'}"></div>
              <div class="bg-gray-600 transition-all duration-500" :style="{width: votePercentages.abstain + '%'}"></div>
              <div class="bg-red-400 transition-all duration-500" :style="{width: votePercentages.no + '%'}"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between text-sm font-mono mb-2">
              <span class="text-gray-400">Time to Decision</span>
              <span class="text-cyan-400">Week {{ currentWeek }}</span>
            </div>
            <div class="meter-bar">
              <div class="meter-fill bg-gradient-to-r from-orange-500 to-cyan-400" :style="{width: timeProgress + '%'}"></div>
            </div>
          </div>
        </div>

        <div class="flex gap-4">
          <button @click="simulateVoting" class="btn-primary flex-1">
            Simulate Voting
          </button>
          <button @click="newProposal" class="btn-secondary flex-1">
            New Proposal
          </button>
        </div>

        <div v-if="result" class="mt-4 p-3 bg-dark-900 rounded text-center font-mono" :class="resultColor">
          {{ result }}
        </div>
      </div>

      <div class="card">
        <h2 class="text-xl font-mono font-bold mb-4">Model Comparison</h2>

        <div class="space-y-4">
          <div v-for="metric in metrics" :key="metric.name">
            <div class="flex justify-between text-sm font-mono mb-2">
              <span class="text-gray-400">{{ metric.name }}</span>
              <span :class="metric.color">{{ getMetricValue(metric.key) }}%</span>
            </div>
            <div class="meter-bar">
              <div
                class="meter-fill transition-all duration-500"
                :class="metric.barColor"
                :style="{width: getMetricValue(metric.key) + '%'}"
              ></div>
            </div>
          </div>
        </div>

        <div class="mt-6 p-4 bg-dark-900 rounded">
          <h3 class="font-mono text-sm text-cyan-400 mb-2">Key Insights</h3>
          <ul class="text-sm text-gray-300 space-y-1">
            <li v-for="insight in currentInsights" :key="insight">• {{ insight }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import GovernanceModelCard from '@/components/governance/GovernanceModelCard.vue'

interface GovernanceModel {
  id: string
  name: string
  description: string
  icon: string
  color: string
  metrics: {
    speed: number
    inclusivity: number
    scalability: number
    conflictResolution: number
  }
  insights: string[]
}

const governanceModels: GovernanceModel[] = [
  {
    id: 'consensus',
    name: 'Consensus',
    description: 'Everyone must agree or not block. Democratic but slow.',
    icon: '🤝',
    color: '#9d4edd',
    metrics: { speed: 20, inclusivity: 100, scalability: 30, conflictResolution: 40 },
    insights: [
      'Works best for small groups',
      'One blocker can halt everything',
      'Builds strong community buy-in'
    ]
  },
  {
    id: 'board',
    name: 'Board + Do-ocracy',
    description: 'Elected board handles big decisions, daily work is do-ocracy.',
    icon: '⚖️',
    color: '#00d4aa',
    metrics: { speed: 60, inclusivity: 70, scalability: 80, conflictResolution: 75 },
    insights: [
      'Balances efficiency and democracy',
      'Periodic accountability through elections',
      'Clear escalation path for conflicts'
    ]
  },
  {
    id: 'doocracy',
    name: 'Pure Do-ocracy',
    description: 'Whoever does the work decides. Fast but can lack coordination.',
    icon: '⚡',
    color: '#ff6b35',
    metrics: { speed: 90, inclusivity: 40, scalability: 50, conflictResolution: 30 },
    insights: [
      'Maximum autonomy and speed',
      'Can lead to duplicate efforts',
      'Struggles with irreversible decisions'
    ]
  },
  {
    id: 'bdfl',
    name: 'BDFL',
    description: 'Benevolent Dictator For Life. Efficient but single point of failure.',
    icon: '👑',
    color: '#ffd166',
    metrics: { speed: 100, inclusivity: 20, scalability: 40, conflictResolution: 90 },
    insights: [
      'Clear vision and direction',
      'Risk of founder syndrome',
      'Succession planning critical'
    ]
  }
]

const proposals = [
  'Buy a new laser cutter for $15,000',
  'Change meeting time from Tuesday to Thursday',
  'Accept corporate sponsorship from Tech Corp',
  'Ban member for repeated code of conduct violations',
  'Increase monthly dues by $20',
  'Allow 24/7 access for trusted members',
  'Install security cameras in common areas',
  'Create a quiet work zone policy'
]

const metrics = [
  { name: 'Decision Speed', key: 'speed', color: 'text-cyan-400', barColor: 'bg-cyan-400' },
  { name: 'Inclusivity', key: 'inclusivity', color: 'text-purple-400', barColor: 'bg-purple-400' },
  { name: 'Scalability', key: 'scalability', color: 'text-orange-400', barColor: 'bg-orange-400' },
  { name: 'Conflict Resolution', key: 'conflictResolution', color: 'text-green-400', barColor: 'bg-green-400' }
]

const selectedModel = ref('board')
const currentProposal = ref(proposals[0])
const votes = ref({ yes: 0, no: 0, abstain: 12 })
const currentWeek = ref(0)
const result = ref('')
const isSimulating = ref(false)

const totalVotes = computed(() => votes.value.yes + votes.value.no + votes.value.abstain)

const votePercentages = computed(() => {
  const total = totalVotes.value || 1
  return {
    yes: (votes.value.yes / total) * 100,
    no: (votes.value.no / total) * 100,
    abstain: (votes.value.abstain / total) * 100
  }
})

const timeProgress = computed(() => Math.min((currentWeek.value / 8) * 100, 100))

const currentModel = computed(() =>
  governanceModels.find(m => m.id === selectedModel.value) || governanceModels[0]
)

const currentInsights = computed(() => currentModel.value.insights)

const resultColor = computed(() => {
  if (result.value.includes('Passed')) return 'text-green-400'
  if (result.value.includes('Failed')) return 'text-red-400'
  return 'text-yellow-400'
})

const selectModel = (id: string) => {
  selectedModel.value = id
  resetSimulation()
}

const getMetricValue = (key: string) => {
  return currentModel.value.metrics[key as keyof typeof currentModel.value.metrics]
}

const simulateVoting = () => {
  if (isSimulating.value) return
  isSimulating.value = true

  const interval = setInterval(() => {
    currentWeek.value++

    if (votes.value.abstain > 0) {
      const votersThisWeek = Math.min(3, votes.value.abstain)

      for (let i = 0; i < votersThisWeek; i++) {
        votes.value.abstain--

        const voteChance = Math.random()
        const blockChance = currentModel.value.id === 'consensus' ? 0.3 : 0.1

        if (voteChance < blockChance) {
          votes.value.no++
        } else if (voteChance < 0.7) {
          votes.value.yes++
        } else {
          votes.value.abstain++
        }
      }
    }

    if (votes.value.abstain === 0 || currentWeek.value >= 8) {
      clearInterval(interval)
      determineResult()
      isSimulating.value = false
    }
  }, 500)
}

const determineResult = () => {
  const yesPercentage = (votes.value.yes / totalVotes.value) * 100

  switch(selectedModel.value) {
    case 'consensus':
      result.value = votes.value.no === 0 ? 'Passed by consensus' : 'Blocked by dissent'
      break
    case 'board':
      result.value = yesPercentage > 50 ? 'Passed by board vote' : 'Failed to reach majority'
      break
    case 'doocracy':
      result.value = votes.value.yes > 0 ? 'Implemented by doers' : 'No one took action'
      break
    case 'bdfl':
      result.value = Math.random() > 0.2 ? 'Approved by BDFL' : 'Rejected by BDFL'
      break
  }
}

const newProposal = () => {
  currentProposal.value = proposals[Math.floor(Math.random() * proposals.length)]
  resetSimulation()
}

const resetSimulation = () => {
  votes.value = { yes: 0, no: 0, abstain: 12 }
  currentWeek.value = 0
  result.value = ''
  isSimulating.value = false
}
</script>