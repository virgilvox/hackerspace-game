<template>
  <section class="view models-view">
    <div class="view-content">
      <h3 class="section-title">Governance Models</h3>

      <div class="models-comparison">
        <div
          v-for="model in models"
          :key="model.type"
          class="model-card"
          :class="{ expanded: selectedModel === model.type }"
          @click="selectModel(model.type)"
        >
          <div class="model-header">
            <Icon :name="model.icon" :size="28" />
            <h4>{{ model.name }}</h4>
          </div>

          <div class="model-metrics">
            <div class="metric">
              <span class="metric-label">Speed</span>
              <div class="metric-bar">
                <div class="metric-fill" :style="{ width: model.speed + '%' }"></div>
              </div>
            </div>
            <div class="metric">
              <span class="metric-label">Buy-in</span>
              <div class="metric-bar">
                <div class="metric-fill" :style="{ width: model.buyin + '%' }"></div>
              </div>
            </div>
            <div class="metric">
              <span class="metric-label">Stability</span>
              <div class="metric-bar">
                <div class="metric-fill" :style="{ width: model.stability + '%' }"></div>
              </div>
            </div>
          </div>

          <transition name="expand">
            <div class="model-details" v-if="selectedModel === model.type">
              <div class="detail-section">
                <strong>How it works:</strong>
                <p>{{ model.how }}</p>
              </div>
              <div class="detail-section">
                <strong>Best for:</strong>
                <p>{{ model.bestFor }}</p>
              </div>
              <div class="detail-section">
                <strong>Watch out:</strong>
                <p class="warning">{{ model.danger }}</p>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>See failures</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const selectedModel = ref<string | null>(null)

const models = [
  {
    type: 'dictator',
    name: 'Benevolent Dictator',
    icon: 'crown',
    speed: 100,
    buyin: 30,
    stability: 50,
    how: 'One founder/leader makes all major decisions. Others can suggest but not decide.',
    bestFor: 'Early stages, crisis situations, or when vision clarity is critical.',
    danger: 'Burnout, resentment, single point of failure. What happens when they leave?'
  },
  {
    type: 'board',
    name: 'Board of Directors',
    icon: 'users',
    speed: 70,
    buyin: 60,
    stability: 80,
    how: 'Elected board meets regularly to make decisions. Members vote for board.',
    bestFor: 'Established spaces needing consistent governance with some democratic input.',
    danger: 'Can become cliquish, disconnected from membership, or paralyzed by politics.'
  },
  {
    type: 'consensus',
    name: 'Full Consensus',
    icon: 'check-square',
    speed: 20,
    buyin: 100,
    stability: 60,
    how: 'Every decision requires agreement from all members. One person can block.',
    bestFor: 'Small, high-trust groups with shared values and lots of time.',
    danger: 'One bad actor can paralyze everything. Exhausting. Often devolves to hidden hierarchy.'
  },
  {
    type: 'democracy',
    name: 'Direct Democracy',
    icon: 'trending-up',
    speed: 50,
    buyin: 75,
    stability: 70,
    how: 'Members vote on all major decisions. Simple majority wins.',
    bestFor: 'Medium-sized groups wanting fair representation without consensus burden.',
    danger: 'Tyranny of the majority. Low engagement. Voting fatigue.'
  },
  {
    type: 'anarchist',
    name: 'Anarchist/No Structure',
    icon: 'git-branch',
    speed: 40,
    buyin: 50,
    stability: 30,
    how: 'No formal structure. Decisions emerge organically through action.',
    bestFor: 'Highly independent makers who hate meetings and bureaucracy.',
    danger: 'Hidden power structures emerge. Conflicts have no resolution path.'
  },
  {
    type: 'hybrid',
    name: 'Hybrid Model',
    icon: 'layers',
    speed: 60,
    buyin: 70,
    stability: 75,
    how: 'Mix methods: Board for operations, consensus for values, democracy for projects.',
    bestFor: 'Mature communities that understand their needs and can handle complexity.',
    danger: 'Confusion about which method applies when. Can get overly complex.'
  }
]

const selectModel = (type: string) => {
  selectedModel.value = selectedModel.value === type ? null : type
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  setTimeout(() => {
    emit('complete')
  }, 1500)
})
</script>

<style scoped>
.view {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.view-content {
  max-width: 800px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 32px;
}

.models-comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.model-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.model-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.model-card.expanded {
  grid-column: 1 / -1;
  background: var(--bg-elevated);
  border-color: var(--accent-orange);
}

.model-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.model-header h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0;
}

.model-metrics {
  display: grid;
  gap: 12px;
  margin-bottom: 16px;
}

.metric {
  display: flex;
  align-items: center;
  gap: 12px;
}

.metric-label {
  font-size: 0.8rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  min-width: 70px;
}

.metric-bar {
  flex: 1;
  height: 8px;
  background: var(--bg-elevated);
  border-radius: 4px;
  overflow: hidden;
}

.metric-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--accent-orange));
  transition: width 1s ease-out;
}

.model-details {
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.detail-section {
  margin-bottom: 16px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-section strong {
  color: var(--accent);
  display: block;
  margin-bottom: 4px;
  font-size: 0.9rem;
}

.detail-section p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-dim);
}

.detail-section .warning {
  color: var(--accent-red);
}

.expand-enter-active, .expand-leave-active {
  transition: all 0.3s ease;
}

.expand-enter-from, .expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to, .expand-leave-from {
  max-height: 400px;
  opacity: 1;
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 16px 32px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 auto;
}

.continue-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
}

@media (max-width: 600px) {
  .models-comparison {
    grid-template-columns: 1fr;
  }
}
</style>