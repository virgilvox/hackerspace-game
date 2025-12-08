<template>
  <section class="view prevention-view">
    <div class="view-content">
      <h3 class="section-title">Preventing Burnout</h3>

      <div class="prevention-strategies">
        <div
          v-for="(strategy, i) in strategies"
          :key="i"
          class="strategy-card"
          :style="{ animationDelay: i * 0.1 + 's' }"
          @click="toggleStrategy(i)"
          :class="{ active: activeStrategies.includes(i) }"
        >
          <div class="strategy-header">
            <div class="strategy-check">
              <Icon :name="activeStrategies.includes(i) ? 'check-square' : 'square'" :size="20" />
            </div>
            <div class="strategy-content">
              <h4>{{ strategy.title }}</h4>
              <p>{{ strategy.desc }}</p>
            </div>
          </div>
          <transition name="slide">
            <div class="strategy-how" v-if="activeStrategies.includes(i)">
              <strong>How to implement:</strong>
              <ul>
                <li v-for="step in strategy.steps" :key="step">{{ step }}</li>
              </ul>
            </div>
          </transition>
        </div>
      </div>

      <div class="burnout-score">
        <h4>Burnout Prevention Score</h4>
        <div class="score-bar">
          <div class="score-fill" :style="{ width: preventionScore + '%' }"></div>
        </div>
        <p class="score-message">{{ scoreMessage }}</p>
      </div>

      <div class="key-reminder">
        <Icon name="alert-circle" :size="20" />
        <p>
          <strong>Remember:</strong> Burnout isn't weakness. It's what happens when
          passionate people give too much. Protect your energy to protect your community.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Sustainability practices</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const activeStrategies = ref<number[]>([])

const strategies = [
  {
    title: 'Set Boundaries',
    desc: 'Learn to say no. You can\'t do everything.',
    steps: [
      'Define your maximum weekly commitment hours',
      'Stick to it even when pressured',
      'Help others step up instead of doing it yourself'
    ]
  },
  {
    title: 'Rotate Responsibilities',
    desc: 'No one should own a critical task forever.',
    steps: [
      'Document all critical processes',
      'Train at least two backups for each role',
      'Enforce mandatory rotation every 6-12 months'
    ]
  },
  {
    title: 'Celebrate Small Wins',
    desc: 'Recognition fuels motivation.',
    steps: [
      'Weekly shout-outs for contributions',
      'Monthly member spotlight',
      'Annual awards for different types of work'
    ]
  },
  {
    title: 'Take Real Breaks',
    desc: 'Stepping back isn\'t abandonment.',
    steps: [
      'Schedule regular sabbaticals',
      'No guilt for taking time off',
      'Welcome people back warmly'
    ]
  },
  {
    title: 'Share the Load',
    desc: 'Many hands make light work.',
    steps: [
      'Break big tasks into small pieces',
      'Make it easy for people to help',
      'Thank everyone who contributes'
    ]
  },
  {
    title: 'Monitor Warning Signs',
    desc: 'Catch burnout early.',
    steps: [
      'Regular check-ins with key volunteers',
      'Watch for decreased participation',
      'Act at first signs of cynicism'
    ]
  }
]

const toggleStrategy = (index: number) => {
  const idx = activeStrategies.value.indexOf(index)
  if (idx >= 0) {
    activeStrategies.value.splice(idx, 1)
  } else {
    activeStrategies.value.push(index)
  }
}

const preventionScore = computed(() => {
  return Math.round((activeStrategies.value.length / strategies.length) * 100)
})

const scoreMessage = computed(() => {
  const score = preventionScore.value
  if (score === 0) return 'Click strategies to build your prevention plan'
  if (score < 30) return 'High burnout risk - implement more strategies'
  if (score < 60) return 'Moderate protection - keep building'
  if (score < 90) return 'Good foundation - almost there'
  return 'Excellent burnout prevention!'
})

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
  margin-bottom: 32px;
}

.prevention-strategies {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.strategy-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  opacity: 0;
  animation: fadeInLeft 0.6s ease-out forwards;
  transition: all 0.3s;
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.strategy-card:hover {
  border-color: var(--accent);
}

.strategy-card.active {
  border-color: var(--accent-orange);
  background: var(--bg-elevated);
}

.strategy-header {
  display: flex;
  gap: 12px;
}

.strategy-check {
  flex-shrink: 0;
  color: var(--accent);
}

.strategy-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0 0 4px 0;
}

.strategy-content p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-dim);
}

.strategy-how {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.strategy-how strong {
  color: var(--accent);
  display: block;
  margin-bottom: 8px;
  font-size: 0.85rem;
}

.strategy-how ul {
  margin: 0;
  padding-left: 20px;
}

.strategy-how li {
  margin: 4px 0;
  font-size: 0.85rem;
  color: var(--text-dim);
}

.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from, .slide-leave-to {
  max-height: 0;
  opacity: 0;
}

.slide-enter-to, .slide-leave-from {
  max-height: 200px;
  opacity: 1;
}

.burnout-score {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
}

.burnout-score h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent);
  margin: 0 0 12px 0;
}

.score-bar {
  height: 20px;
  background: var(--bg-card);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 12px;
}

.score-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-red), var(--accent-orange), var(--accent));
  transition: width 0.5s ease-out;
}

.score-message {
  margin: 0;
  text-align: center;
  color: var(--text-dim);
  font-style: italic;
}

.key-reminder {
  background: rgba(255, 217, 61, 0.1);
  border: 2px solid rgba(255, 217, 61, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.key-reminder p {
  margin: 0;
  line-height: 1.6;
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