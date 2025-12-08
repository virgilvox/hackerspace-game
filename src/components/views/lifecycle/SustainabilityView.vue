<template>
  <section class="view sustainability-view">
    <div class="view-content">
      <h3 class="section-title">Building Sustainability</h3>

      <div class="sustainability-pillars">
        <div
          v-for="(pillar, i) in pillars"
          :key="i"
          class="pillar-card"
          :style="{ animationDelay: i * 0.15 + 's' }"
        >
          <div class="pillar-icon">
            <Icon :name="pillar.icon" :size="32" />
          </div>
          <h4>{{ pillar.name }}</h4>
          <p>{{ pillar.desc }}</p>
          <div class="pillar-practices">
            <div class="practice" v-for="practice in pillar.practices" :key="practice">
              <Icon name="check" :size="14" />
              <span>{{ practice }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="sustainability-formula">
        <h4>The Sustainability Equation</h4>
        <div class="equation">
          <div class="equation-part">
            <Icon name="users" :size="24" />
            <span>Diverse Revenue</span>
          </div>
          <span class="operator">+</span>
          <div class="equation-part">
            <Icon name="heart" :size="24" />
            <span>Engaged Community</span>
          </div>
          <span class="operator">+</span>
          <div class="equation-part">
            <Icon name="refresh-cw" :size="24" />
            <span>Leadership Rotation</span>
          </div>
          <span class="operator">=</span>
          <div class="equation-result">
            <Icon name="award" :size="24" />
            <span>Long-term Survival</span>
          </div>
        </div>
      </div>

      <div class="closing-thought">
        <Icon name="star" :size="20" />
        <p>
          <strong>The Ultimate Truth:</strong> Hackerspaces don't die from lack of money or space.
          They die when people stop caring. Keep the passion alive, and everything else will follow.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Next Chapter: Sandbox</span>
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

const pillars = [
  {
    icon: 'dollar-sign',
    name: 'Financial Health',
    desc: 'Multiple revenue streams prevent single-point failure',
    practices: [
      'Membership dues cover basics',
      'Classes and workshops for extra',
      'Grants for special projects',
      '6-month emergency fund'
    ]
  },
  {
    icon: 'users',
    name: 'Human Resources',
    desc: 'Prevent burnout through distribution',
    practices: [
      'No one person holds all keys',
      'Rotate unglamorous tasks',
      'Document all processes',
      'Succession planning'
    ]
  },
  {
    icon: 'target',
    name: 'Clear Mission',
    desc: 'Know why you exist and for whom',
    practices: [
      'Written mission statement',
      'Regular community input',
      'Measure against mission',
      'Evolve purposefully'
    ]
  },
  {
    icon: 'shield',
    name: 'Resilient Culture',
    desc: 'Strong culture survives challenges',
    practices: [
      'Onboard new members well',
      'Celebrate achievements',
      'Learn from failures',
      'Maintain core values'
    ]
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
  max-width: 800px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 40px;
}

.sustainability-pillars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.pillar-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.pillar-icon {
  width: 64px;
  height: 64px;
  margin-bottom: 16px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
}

.pillar-card h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0 0 12px 0;
}

.pillar-card > p {
  margin: 0 0 16px 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text);
}

.pillar-practices {
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.practice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 8px 0;
}

.practice span {
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.4;
}

.sustainability-formula {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.sustainability-formula h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent);
  text-align: center;
  margin: 0 0 24px 0;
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
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: var(--bg-card);
  border-radius: 8px;
}

.equation-part span {
  font-size: 0.85rem;
  text-align: center;
}

.operator {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
}

.equation-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: var(--accent);
  color: var(--bg);
  border-radius: 8px;
  font-weight: bold;
}

.closing-thought {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.closing-thought p {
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
  .sustainability-pillars {
    grid-template-columns: 1fr;
  }

  .equation {
    flex-direction: column;
  }

  .operator {
    transform: rotate(90deg);
  }
}
</style>