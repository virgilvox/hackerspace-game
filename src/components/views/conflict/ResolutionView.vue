<template>
  <section class="view resolution-view">
    <div class="view-content">
      <h3 class="section-title">Resolution Strategies</h3>

      <div class="strategies">
        <div
          v-for="(strategy, i) in strategies"
          :key="i"
          class="strategy-card"
          @click="selectStrategy(i)"
          :class="{ selected: selectedStrategy === i }"
        >
          <div class="strategy-header">
            <Icon :name="strategy.icon" :size="24" />
            <h4>{{ strategy.name }}</h4>
          </div>

          <p class="strategy-desc">{{ strategy.desc }}</p>

          <div class="strategy-details">
            <div class="detail-row">
              <span class="label">Best for:</span>
              <span class="value">{{ strategy.bestFor }}</span>
            </div>
            <div class="detail-row">
              <span class="label">Success rate:</span>
              <div class="success-bar">
                <div class="success-fill" :style="{ width: strategy.success + '%' }"></div>
              </div>
            </div>
          </div>

          <transition name="slide">
            <div class="strategy-example" v-if="selectedStrategy === i">
              <strong>Example:</strong>
              <p>{{ strategy.example }}</p>
            </div>
          </transition>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Prevention tactics</span>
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

const selectedStrategy = ref<number | null>(null)

const strategies = [
  {
    icon: 'message-circle',
    name: 'Direct Communication',
    desc: 'Parties talk it out directly',
    bestFor: 'Early stage conflicts',
    success: 70,
    example: 'The Builder and Talker schedule a coffee meeting to discuss their budget concerns and find middle ground.'
  },
  {
    icon: 'users',
    name: 'Mediation',
    desc: 'Neutral third party facilitates',
    bestFor: 'Emotional conflicts',
    success: 85,
    example: 'A respected elder member helps the Old Guard and New Blood understand each other\'s perspectives.'
  },
  {
    icon: 'file-text',
    name: 'Written Proposals',
    desc: 'Formal proposals with community input',
    bestFor: 'Policy disagreements',
    success: 60,
    example: 'Both sides write detailed proposals for new safety rules, community votes after discussion.'
  },
  {
    icon: 'clock',
    name: 'Cooling Off Period',
    desc: 'Mandatory pause before decisions',
    bestFor: 'Heated situations',
    success: 75,
    example: '48-hour rule: No major decisions can be made within 48 hours of a heated argument.'
  },
  {
    icon: 'shield',
    name: 'Conflict Committee',
    desc: 'Standing committee handles disputes',
    bestFor: 'Recurring issues',
    success: 65,
    example: 'Three trusted members form a committee that meets monthly to address any conflicts.'
  },
  {
    icon: 'refresh-cw',
    name: 'Trial Periods',
    desc: 'Test solutions temporarily',
    bestFor: 'Uncertain outcomes',
    success: 80,
    example: 'Try the new access policy for 3 months, then evaluate with data before making permanent.'
  }
]

const selectStrategy = (index: number) => {
  selectedStrategy.value = selectedStrategy.value === index ? null : index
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

.strategies {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.strategy-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.strategy-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.strategy-card.selected {
  border-color: var(--accent-orange);
  background: var(--bg-elevated);
}

.strategy-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.strategy-header h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0;
}

.strategy-desc {
  color: var(--text);
  margin: 0 0 16px 0;
  font-size: 0.9rem;
  line-height: 1.5;
}

.strategy-details {
  padding: 12px 0;
  border-top: 1px solid var(--border);
}

.detail-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0;
}

.label {
  font-size: 0.8rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  min-width: 80px;
}

.value {
  flex: 1;
  font-size: 0.85rem;
}

.success-bar {
  flex: 1;
  height: 6px;
  background: var(--bg-elevated);
  border-radius: 3px;
  overflow: hidden;
}

.success-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--accent-orange));
  transition: width 0.5s ease-out;
}

.strategy-example {
  margin-top: 16px;
  padding: 12px;
  background: rgba(0, 212, 170, 0.1);
  border-radius: 6px;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 200px;
  }
}

.strategy-example strong {
  color: var(--accent);
  display: block;
  margin-bottom: 4px;
}

.strategy-example p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
  font-style: italic;
}

.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from, .slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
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