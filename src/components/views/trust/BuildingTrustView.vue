<template>
  <section class="view building-view">
    <div class="view-content">
      <h3 class="section-title">Building Trust</h3>

      <div class="strategies-container">
        <div
          v-for="(strategy, i) in strategies"
          :key="i"
          class="strategy-card"
          :style="{ animationDelay: i * 0.15 + 's' }"
        >
          <div class="strategy-icon">
            <Icon :name="strategy.icon" :size="24" />
          </div>
          <div class="strategy-content">
            <h4>{{ strategy.title }}</h4>
            <p>{{ strategy.desc }}</p>
            <div class="trust-impact">
              <span class="impact-label">Trust impact:</span>
              <div class="impact-bar">
                <div class="impact-fill" :style="{ width: strategy.impact + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="trust-equation">
        <h4>The Trust Equation</h4>
        <div class="equation">
          <div class="equation-part">
            <span class="part-label">Consistency</span>
            <span class="operator">×</span>
          </div>
          <div class="equation-part">
            <span class="part-label">Transparency</span>
            <span class="operator">×</span>
          </div>
          <div class="equation-part">
            <span class="part-label">Time</span>
            <span class="operator">=</span>
          </div>
          <div class="equation-result">
            <span class="part-label">Trust</span>
          </div>
        </div>
      </div>

      <div class="key-point">
        <Icon name="star" :size="20" />
        <p>
          <strong>Remember:</strong> Trust is the foundation of all community systems.
          Without it, no governance model, decision process, or rule system will work.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Next Chapter: Conflict</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const strategies = [
  {
    icon: 'repeat',
    title: 'Start Small, Build Consistently',
    desc: 'Begin with low-stakes collaborations and gradually increase complexity',
    impact: 60
  },
  {
    icon: 'book-open',
    title: 'Document Everything',
    desc: 'Clear agreements and transparent processes prevent misunderstandings',
    impact: 75
  },
  {
    icon: 'award',
    title: 'Celebrate Reliability',
    desc: 'Publicly recognize those who consistently follow through',
    impact: 85
  },
  {
    icon: 'users',
    title: 'Create Redundancy',
    desc: 'Multiple trusted people for critical roles prevents single points of failure',
    impact: 70
  },
  {
    icon: 'message-circle',
    title: 'Address Issues Early',
    desc: 'Small problems addressed quickly prevent trust erosion',
    impact: 90
  },
  {
    icon: 'handshake',
    title: 'Honor the Boring Work',
    desc: 'Those who do unglamorous tasks deserve extra trust and recognition',
    impact: 95
  }
]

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
  color: var(--accent);
  text-align: center;
  margin-bottom: 40px;
}

.strategies-container {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.strategy-card {
  background: var(--bg-card);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  padding: 16px;
  display: flex;
  gap: 16px;
  opacity: 0;
  animation: slideIn 0.6s ease-out forwards;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.strategy-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
}

.strategy-content {
  flex: 1;
}

.strategy-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0 0 8px 0;
}

.strategy-content p {
  margin: 0 0 12px 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-dim);
}

.trust-impact {
  display: flex;
  align-items: center;
  gap: 12px;
}

.impact-label {
  font-size: 0.8rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.impact-bar {
  flex: 1;
  height: 8px;
  background: var(--bg-elevated);
  border-radius: 4px;
  overflow: hidden;
}

.impact-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--accent-orange));
  transition: width 1s ease-out;
  animation: fillBar 1.5s ease-out;
}

@keyframes fillBar {
  from { width: 0; }
}

.trust-equation {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.trust-equation h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent);
  text-align: center;
  margin: 0 0 20px 0;
}

.equation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.equation-part {
  display: flex;
  align-items: center;
  gap: 12px;
}

.part-label {
  font-family: 'Space Mono', monospace;
  padding: 8px 16px;
  background: var(--bg-card);
  border-radius: 6px;
  border: 1px solid var(--border);
}

.operator {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
}

.equation-result .part-label {
  background: var(--accent);
  color: var(--bg);
  border: none;
  font-weight: bold;
}

.key-point {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.key-point p {
  margin: 0;
  line-height: 1.6;
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 20px 40px;
  font-size: 1rem;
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
  box-shadow: 0 10px 30px rgba(0,212,170,0.3);
}

@media (max-width: 600px) {
  .equation {
    flex-direction: column;
  }

  .operator {
    transform: rotate(90deg);
  }
}
</style>