<template>
  <section class="view failures-view">
    <div class="view-content">
      <h3 class="section-title">When Governance Fails</h3>

      <div class="failure-scenarios">
        <div
          v-for="(failure, i) in failures"
          :key="i"
          class="failure-card"
          @click="selectFailure(i)"
          :class="{ active: selectedFailure === i }"
        >
          <div class="failure-header">
            <Icon :name="failure.icon" :size="24" />
            <h4>{{ failure.title }}</h4>
          </div>

          <div class="failure-story">
            <p>{{ failure.setup }}</p>
          </div>

          <transition name="collapse">
            <div class="failure-breakdown" v-if="selectedFailure === i">
              <div class="breakdown-step" v-for="(step, j) in failure.steps" :key="j">
                <div class="step-number">{{ j + 1 }}</div>
                <p>{{ step }}</p>
              </div>
              <div class="failure-result">
                <Icon name="x-circle" :size="20" />
                <strong>Result:</strong> {{ failure.result }}
              </div>
            </div>
          </transition>
        </div>
      </div>

      <div class="common-patterns">
        <h4>Common Failure Patterns</h4>
        <div class="pattern" v-for="pattern in patterns" :key="pattern">
          <Icon name="alert-triangle" :size="16" />
          <span>{{ pattern }}</span>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Evolution strategies</span>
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

const selectedFailure = ref<number | null>(null)

const failures = [
  {
    icon: 'crown',
    title: 'The Dictator Burns Out',
    setup: 'Sarah founded the space and made all decisions for 3 years...',
    steps: [
      'Sarah gets exhausted from constant decisions',
      'She takes a "break" but no succession plan exists',
      'Power vacuum creates chaos and infighting',
      'Multiple factions claim authority'
    ],
    result: 'Space fragments into competing groups or closes'
  },
  {
    icon: 'users',
    title: 'Board Becomes Clique',
    setup: 'The board has been the same 5 friends for years...',
    steps: [
      'Board stops holding open meetings',
      'Decisions favor board members\' projects',
      'New members feel excluded and stop contributing',
      'Board wonders why "nobody else steps up"'
    ],
    result: 'Space becomes private club for the in-group'
  },
  {
    icon: 'check-square',
    title: 'Consensus Paralysis',
    setup: 'Every decision requires unanimous agreement...',
    steps: [
      'One member blocks every proposal they dislike',
      'Meetings become 4-hour arguments',
      'Members stop attending to avoid conflict',
      'Nothing gets decided, space stagnates'
    ],
    result: 'Members leave for spaces that actually function'
  },
  {
    icon: 'trending-up',
    title: 'Democracy Fatigue',
    setup: 'Members vote on everything, even minor issues...',
    steps: [
      'Constant voting requests overwhelm members',
      'Participation drops to the same few people',
      'Those few effectively control all decisions',
      'It\'s an oligarchy with extra steps'
    ],
    result: 'Pretend democracy hiding actual oligarchy'
  }
]

const patterns = [
  'No governance model survives contact with human nature unchanged',
  'The model that got you started won\'t get you to sustainability',
  'Hidden power structures are worse than explicit ones',
  'Every model fails eventually. Plan for transitions'
]

const selectFailure = (index: number) => {
  selectedFailure.value = selectedFailure.value === index ? null : index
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
  max-width: 700px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent-red);
  text-align: center;
  margin-bottom: 32px;
}

.failure-scenarios {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.failure-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.failure-card:hover {
  border-color: var(--accent-red);
  transform: translateY(-2px);
}

.failure-card.active {
  border-color: var(--accent-red);
  background: var(--bg-elevated);
}

.failure-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.failure-header h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0;
}

.failure-story p {
  margin: 0;
  font-style: italic;
  color: var(--text-dim);
}

.failure-breakdown {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.breakdown-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.step-number {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  background: var(--accent-red);
  color: var(--bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
}

.breakdown-step p {
  margin: 0;
  line-height: 1.5;
  font-size: 0.9rem;
}

.failure-result {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  background: rgba(239, 71, 111, 0.1);
  border-radius: 6px;
  margin-top: 12px;
  color: var(--accent-red);
}

.failure-result strong {
  margin-right: 4px;
}

.collapse-enter-active, .collapse-leave-active {
  transition: all 0.3s ease;
}

.collapse-enter-from, .collapse-leave-to {
  max-height: 0;
  opacity: 0;
}

.collapse-enter-to, .collapse-leave-from {
  max-height: 500px;
  opacity: 1;
}

.common-patterns {
  background: var(--bg-elevated);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
}

.common-patterns h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent);
  margin: 0 0 16px 0;
}

.pattern {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 12px 0;
  color: var(--text-dim);
}

.pattern span {
  line-height: 1.5;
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
</style>