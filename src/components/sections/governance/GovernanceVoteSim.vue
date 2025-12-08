<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 6B</span>
        </div>
        <h2 class="chapter-title">Governance in Action</h2>
      </div>

      <div class="sim-box">
        <div class="sim-label">
          <Icon name="vote" :size="18" />
          <span>SIMULATION: GOVERNANCE MODELS</span>
        </div>

        <div class="model-selector">
          <button
            v-for="model in governanceModels"
            :key="model.id"
            :class="['model-btn', { active: selectedModel === model.id }]"
            @click="selectModel(model.id)"
          >
            {{ model.name }}
          </button>
        </div>

        <div class="model-info">
          <div class="model-title">
            <Icon :name="currentModelInfo.icon" :size="20" />
            <span>{{ currentModelInfo.name }}</span>
          </div>
          <p class="model-desc">{{ currentModelInfo.description }}</p>
          <div class="model-traits">
            <span class="trait" v-for="trait in currentModelInfo.traits" :key="trait">
              {{ trait }}
            </span>
          </div>
        </div>

        <div class="proposal-card">
          <div class="proposal-title">
            <Icon name="file-plus" :size="18" />
            <span>{{ currentProposal }}</span>
          </div>

          <div class="vote-visual">
            <div class="vote-bar">
              <div class="vote-segment yes" :style="{ width: votePercentages.yes + '%' }">
                <span v-if="votePercentages.yes > 10">{{ votes.yes }}</span>
              </div>
              <div class="vote-segment no" :style="{ width: votePercentages.no + '%' }">
                <span v-if="votePercentages.no > 10">{{ votes.no }}</span>
              </div>
              <div class="vote-segment abstain" :style="{ width: votePercentages.abstain + '%' }">
                <span v-if="votePercentages.abstain > 10">{{ votes.abstain }}</span>
              </div>
            </div>
            <div class="vote-legend">
              <span><span class="dot yes"></span>Yes: {{ votes.yes }}</span>
              <span><span class="dot no"></span>No: {{ votes.no }}</span>
              <span><span class="dot abstain"></span>Abstain: {{ votes.abstain }}</span>
            </div>
          </div>

          <div class="timeline">
            <div class="timeline-label">Week {{ currentWeek }}</div>
            <div class="timeline-bar">
              <div class="timeline-progress" :style="{ width: (currentWeek / maxWeeks) * 100 + '%' }"></div>
            </div>
          </div>

          <div v-if="voteResult" class="result" :class="voteResult.type">
            <Icon :name="voteResult.icon" :size="20" />
            <span>{{ voteResult.text }}</span>
          </div>
        </div>

        <div class="controls">
          <button class="btn" @click="simulateVoting" :disabled="isVoting">
            <Icon name="play" :size="18" />
            Simulate
          </button>
          <button class="btn" @click="newProposal">
            <Icon name="refresh-cw" :size="18" />
            New Proposal
          </button>
          <button class="btn" @click="reset">
            <Icon name="rotate-ccw" :size="18" />
            Reset
          </button>
        </div>

        <div class="stats">
          <div class="stat">
            <div class="stat-value">{{ stats.speed }}</div>
            <div class="stat-label">Speed</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.inclusive }}</div>
            <div class="stat-label">Inclusive</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.scalable }}</div>
            <div class="stat-label">Scalable</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.conflict }}</div>
            <div class="stat-label">Conflict</div>
          </div>
        </div>

        <div class="insight-box">
          <Icon name="lightbulb" :size="18" />
          <span>
            <strong>Finding:</strong> {{ currentInsight }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface GovernanceModel {
  id: string
  name: string
  icon: string
  description: string
  traits: string[]
  threshold: number
  speed: string
  inclusive: string
  scalable: string
  conflict: string
  insight: string
}

const governanceModels: GovernanceModel[] = [
  {
    id: 'consensus',
    name: 'Consensus',
    icon: 'users',
    description: 'Everyone must agree (or not block). Democratic but slow.',
    traits: ['Everyone has veto', 'Very inclusive', 'Gets harder with scale'],
    threshold: 100,
    speed: 'Slow',
    inclusive: 'High',
    scalable: 'Poor',
    conflict: 'Low',
    insight: 'Consensus works beautifully for small, aligned groups but becomes paralyzed at scale.'
  },
  {
    id: 'board',
    name: 'Board',
    icon: 'clipboard-list',
    description: 'Elected board makes decisions. Efficient but less democratic.',
    traits: ['Representative', 'Regular elections', 'Clear accountability'],
    threshold: 51,
    speed: 'Fast',
    inclusive: 'Medium',
    scalable: 'Good',
    conflict: 'Medium',
    insight: 'Boards balance efficiency with representation, but can become disconnected from members.'
  },
  {
    id: 'doocracy',
    name: 'Do-ocracy',
    icon: 'wrench',
    description: 'Those who do the work make decisions. Action-oriented.',
    traits: ['Action over talk', 'Natural authority', 'No meetings needed'],
    threshold: 0,
    speed: 'Instant',
    inclusive: 'Low',
    scalable: 'Good',
    conflict: 'High',
    insight: 'Pure do-ocracy rewards action but can exclude those without time or skills to contribute.'
  },
  {
    id: 'bdfl',
    name: 'BDFL',
    icon: 'star',
    description: 'Benevolent Dictator For Life. Fast but risky.',
    traits: ['One person decides', 'Very fast', 'Lives or dies by leader'],
    threshold: 0,
    speed: 'Instant',
    inclusive: 'None',
    scalable: 'Excellent',
    conflict: 'Variable',
    insight: 'BDFL can work with the right leader, but creates single point of failure and succession crisis.'
  }
]

const proposals = [
  'Buy a new CNC router for $5,000',
  'Change meeting time from 7pm to 6pm',
  'Ban member for code of conduct violation',
  'Increase membership fees by 20%',
  'Move to a new, larger space',
  'Implement 24/7 access system',
  'Create corporate sponsorship program',
  'Mandate safety training for all tools'
]

const selectedModel = ref('board')
const currentProposalIndex = ref(0)
const votes = ref({ yes: 0, no: 0, abstain: 12 })
const currentWeek = ref(0)
const maxWeeks = ref(4)
const isVoting = ref(false)
const voteResult = ref<{ text: string, type: string, icon: string } | null>(null)

const currentModelInfo = computed(() =>
  governanceModels.find(m => m.id === selectedModel.value) || governanceModels[0]
)

const currentProposal = computed(() => proposals[currentProposalIndex.value])

const votePercentages = computed(() => {
  const total = votes.value.yes + votes.value.no + votes.value.abstain
  if (total === 0) return { yes: 0, no: 0, abstain: 100 }
  return {
    yes: (votes.value.yes / total) * 100,
    no: (votes.value.no / total) * 100,
    abstain: (votes.value.abstain / total) * 100
  }
})

const stats = computed(() => ({
  speed: currentModelInfo.value.speed,
  inclusive: currentModelInfo.value.inclusive,
  scalable: currentModelInfo.value.scalable,
  conflict: currentModelInfo.value.conflict
}))

const currentInsight = computed(() => currentModelInfo.value.insight)

const selectModel = (modelId: string) => {
  selectedModel.value = modelId
  reset()
}

const simulateVoting = async () => {
  if (isVoting.value) return

  isVoting.value = true
  voteResult.value = null
  votes.value = { yes: 0, no: 0, abstain: 12 }
  currentWeek.value = 0

  const model = currentModelInfo.value
  const totalMembers = 12

  // Different voting patterns for different models
  if (model.id === 'consensus') {
    maxWeeks.value = 8
    // Consensus takes longer, more discussion
    for (let week = 1; week <= maxWeeks.value; week++) {
      currentWeek.value = week
      await new Promise(resolve => setTimeout(resolve, 400))

      // Gradually convince abstainers
      if (votes.value.abstain > 0 && Math.random() > 0.3) {
        votes.value.abstain--
        if (Math.random() > 0.4) {
          votes.value.yes++
        } else {
          votes.value.no++
        }
      }
    }
  } else if (model.id === 'board') {
    maxWeeks.value = 2
    // Board votes quickly
    for (let week = 1; week <= maxWeeks.value; week++) {
      currentWeek.value = week
      await new Promise(resolve => setTimeout(resolve, 400))

      // Simulate board of 5 voting
      const boardVotes = 5
      for (let i = 0; i < boardVotes; i++) {
        const rand = Math.random()
        if (rand > 0.6) votes.value.yes++
        else if (rand > 0.3) votes.value.no++
        else votes.value.abstain++
      }
      votes.value.abstain = totalMembers - votes.value.yes - votes.value.no
    }
  } else if (model.id === 'doocracy') {
    maxWeeks.value = 0
    currentWeek.value = 0
    // Instant decision by doer
    votes.value = { yes: 1, no: 0, abstain: 11 }
  } else if (model.id === 'bdfl') {
    maxWeeks.value = 0
    currentWeek.value = 0
    // Instant decision by leader
    votes.value = { yes: 1, no: 0, abstain: 11 }
  }

  // Determine result
  const yesPercent = (votes.value.yes / (votes.value.yes + votes.value.no)) * 100

  if (model.id === 'consensus' && votes.value.no > 0) {
    voteResult.value = {
      text: `BLOCKED - One member vetoed (Week ${currentWeek.value})`,
      type: 'blocked',
      icon: 'ban'
    }
  } else if (model.id === 'doocracy') {
    voteResult.value = {
      text: 'IMPLEMENTED - Doer decided and acted',
      type: 'passed',
      icon: 'check-circle'
    }
  } else if (model.id === 'bdfl') {
    voteResult.value = {
      text: 'DECREED - Leader has spoken',
      type: 'passed',
      icon: 'star'
    }
  } else if (yesPercent >= model.threshold) {
    voteResult.value = {
      text: `PASSED - ${Math.round(yesPercent)}% approval (Week ${currentWeek.value})`,
      type: 'passed',
      icon: 'check-circle'
    }
  } else {
    voteResult.value = {
      text: `FAILED - Only ${Math.round(yesPercent)}% approval (Week ${currentWeek.value})`,
      type: 'failed',
      icon: 'x-circle'
    }
  }

  isVoting.value = false
}

const newProposal = () => {
  currentProposalIndex.value = (currentProposalIndex.value + 1) % proposals.length
  reset()
}

const reset = () => {
  votes.value = { yes: 0, no: 0, abstain: 12 }
  currentWeek.value = 0
  voteResult.value = null
  isVoting.value = false
}
</script>

<style scoped>
.section {
  min-height: 100vh;
  min-height: 100dvh;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  padding: 20px;
  position: relative;
}

.section-inner {
  max-width: 700px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.chapter-header {
  margin-bottom: 20px;
}

.chapter-num {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent-orange);
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.chapter-title {
  font-size: clamp(1.4rem, 5vw, 1.9rem);
  color: var(--accent);
  line-height: 1.2;
}

.sim-box {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 18px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.sim-label {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.model-selector {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}

.model-btn {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--text-dim);
  text-transform: uppercase;
}

.model-btn:hover {
  background: var(--bg);
  color: var(--text);
}

.model-btn.active {
  background: var(--accent-orange);
  color: var(--bg);
  border-color: var(--accent-orange);
}

.model-info {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 14px;
  margin-bottom: 14px;
}

.model-title {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.model-desc {
  font-size: 0.85rem;
  color: var(--text);
  margin-bottom: 10px;
}

.model-traits {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.trait {
  background: var(--bg);
  padding: 3px 8px;
  border-radius: 3px;
  font-size: 0.7rem;
  color: var(--text-dim);
}

.proposal-card {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.proposal-title {
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  color: var(--accent-orange);
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.vote-visual {
  margin-bottom: 14px;
}

.vote-bar {
  height: 40px;
  background: var(--bg);
  border-radius: 6px;
  overflow: hidden;
  display: flex;
  margin-bottom: 8px;
}

.vote-segment {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  transition: width 0.5s ease;
}

.vote-segment.yes {
  background: var(--accent);
}

.vote-segment.no {
  background: var(--accent-red);
}

.vote-segment.abstain {
  background: var(--text-dim);
}

.vote-legend {
  display: flex;
  justify-content: space-around;
  font-size: 0.75rem;
  color: var(--text-dim);
}

.vote-legend span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.dot.yes { background: var(--accent); }
.dot.no { background: var(--accent-red); }
.dot.abstain { background: var(--text-dim); }

.timeline {
  margin: 14px 0;
}

.timeline-label {
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.timeline-bar {
  height: 6px;
  background: var(--bg);
  border-radius: 3px;
  overflow: hidden;
}

.timeline-progress {
  height: 100%;
  background: var(--accent-purple);
  transition: width 0.3s;
}

.result {
  padding: 12px;
  border-radius: 6px;
  margin-top: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  animation: fadeIn 0.3s;
}

.result.passed {
  background: rgba(0,212,170,0.1);
  border: 1px solid var(--accent);
  color: var(--accent);
}

.result.failed {
  background: rgba(239,71,111,0.1);
  border: 1px solid var(--accent-red);
  color: var(--accent-red);
}

.result.blocked {
  background: rgba(255,209,102,0.1);
  border: 1px solid var(--accent-yellow);
  color: var(--accent-yellow);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 10px 0;
}

.btn {
  font-family: 'Space Mono', monospace;
  background: var(--bg-elevated);
  color: var(--text);
  border: 1px solid var(--border);
  padding: 10px 16px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.15s;
  border-radius: 4px;
  flex: 1;
  min-width: 80px;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.btn:hover:not(:disabled) {
  background: var(--accent-orange);
  color: var(--bg);
  border-color: var(--accent-orange);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin: 10px 0;
}

.stat {
  background: var(--bg-elevated);
  padding: 10px 6px;
  border-radius: 6px;
  text-align: center;
}

.stat-value {
  font-family: 'Space Mono', monospace;
  font-size: clamp(0.8rem, 3vw, 1rem);
  color: var(--accent);
  font-weight: 700;
}

.stat-label {
  font-size: 0.6rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 4px;
}

.insight-box {
  background: rgba(0,212,170,0.08);
  border: 1px solid rgba(0,212,170,0.25);
  border-radius: 6px;
  padding: 12px 14px;
  margin: 12px 0;
  font-size: 0.85rem;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: var(--text);
}

.insight-box svg {
  color: var(--accent-yellow);
  flex-shrink: 0;
  margin-top: 2px;
}

@media (max-width: 600px) {
  .model-selector {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>