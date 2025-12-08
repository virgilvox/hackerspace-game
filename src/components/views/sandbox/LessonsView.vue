<template>
  <section class="view lessons-view">
    <div class="view-content">
      <h3 class="section-title">Lessons from the Sandbox</h3>

      <div class="lessons-grid">
        <div
          v-for="(lesson, i) in lessons"
          :key="i"
          class="lesson-card"
          :style="{ animationDelay: i * 0.1 + 's' }"
        >
          <div class="lesson-number">{{ i + 1 }}</div>
          <div class="lesson-content">
            <h4>{{ lesson.title }}</h4>
            <p>{{ lesson.insight }}</p>
          </div>
        </div>
      </div>

      <div class="experiment-summary">
        <h4>What We've Learned</h4>
        <div class="summary-points">
          <div class="point" v-for="point in summaryPoints" :key="point">
            <Icon name="check-circle" :size="18" />
            <span>{{ point }}</span>
          </div>
        </div>
      </div>

      <div class="final-thought">
        <Icon name="star" :size="24" />
        <p>
          Every hackerspace is an experiment in community building.
          The patterns are predictable, but the outcomes depend on the
          unique mix of people, place, and purpose. Now you understand the game.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Final thoughts</span>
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

const lessons = [
  {
    title: 'Balance is Everything',
    insight: 'Too many builders = no community. Too many talkers = no progress. Find the sweet spot.'
  },
  {
    title: 'Governance Must Evolve',
    insight: 'What works at 10 members breaks at 50. Build evolution into your system.'
  },
  {
    title: 'Money Isn\'t Everything',
    insight: 'Rich spaces can fail from bad culture. Poor spaces can thrive on passion.'
  },
  {
    title: 'Conflict is Inevitable',
    insight: 'It\'s not if, but when. Having a process matters more than avoiding conflict.'
  },
  {
    title: 'Energy is Finite',
    insight: 'Burnout kills more spaces than bankruptcy. Protect your volunteers.'
  },
  {
    title: 'Culture Beats Rules',
    insight: 'Strong culture self-regulates. Weak culture needs endless rules that no one follows.'
  }
]

const summaryPoints = [
  'Community dynamics follow predictable patterns',
  'Small changes early have huge impacts later',
  'Every solution creates new problems',
  'Success requires constant adaptation',
  'There\'s no perfect system, only tradeoffs'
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

.lessons-grid {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.lesson-card {
  display: flex;
  gap: 20px;
  background: var(--bg-card);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  padding: 20px;
  opacity: 0;
  animation: slideInLeft 0.6s ease-out forwards;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.lesson-number {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  background: var(--accent);
  color: var(--bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  font-weight: bold;
}

.lesson-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0 0 8px 0;
}

.lesson-content p {
  margin: 0;
  line-height: 1.5;
  color: var(--text-dim);
}

.experiment-summary {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.experiment-summary h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent);
  margin: 0 0 20px 0;
}

.summary-points {
  display: grid;
  gap: 12px;
}

.point {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.point span {
  line-height: 1.5;
}

.final-thought {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.final-thought p {
  margin: 0;
  line-height: 1.6;
  font-size: 1.05rem;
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
</style>