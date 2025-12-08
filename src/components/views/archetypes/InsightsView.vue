<template>
  <section class="view insights-view">
    <div class="view-content">
      <div class="insights-header">
        <Icon name="target" :size="48" />
        <h3 class="insights-title">What You Discovered</h3>
      </div>

      <div class="insight-cards">
        <div class="insight-card" v-for="(insight, i) in insights" :key="i" :style="{ animationDelay: i * 0.2 + 's' }">
          <Icon :name="insight.icon" :size="24" />
          <div class="insight-content">
            <h4>{{ insight.title }}</h4>
            <p>{{ insight.text }}</p>
          </div>
        </div>
      </div>

      <div class="key-learning">
        <Icon name="star" :size="20" />
        <p>
          <strong>Key Learning:</strong> The ideal hackerspace has 30-40% builders, minimal drama,
          and a balance between action and discussion. Too many passive members dilutes responsibility.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Next Chapter: Do-ocracy</span>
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

const insights = [
  {
    icon: 'wrench',
    title: 'Builders are Essential',
    text: 'Without enough builders (30%+), spaces become all talk and no action.'
  },
  {
    icon: 'flame',
    title: 'One Bad Apple',
    text: 'Even 10% toxic members can destroy community culture. Zero tolerance works.'
  },
  {
    icon: 'users',
    title: 'Balance Matters',
    text: 'The best communities have active builders, some organizers, and minimal drama.'
  }
]

const proceed = () => {
  emit('next')
}

onMounted(() => {
  setTimeout(() => {
    emit('complete')
  }, 1000)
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
  max-width: 600px;
  width: 100%;
}

.insights-header {
  text-align: center;
  margin-bottom: 40px;
}

.insights-header > :global(svg) {
  color: var(--accent-orange);
  margin-bottom: 16px;
}

.insights-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
}

.insight-cards {
  margin-bottom: 32px;
}

.insight-card {
  background: var(--bg-card);
  border-left: 3px solid var(--accent-orange);
  border-radius: 0 8px 8px 0;
  padding: 20px;
  margin-bottom: 16px;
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

.insight-card :global(svg) {
  color: var(--accent-orange);
  flex-shrink: 0;
}

.insight-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent);
  margin: 0 0 8px 0;
}

.insight-content p {
  margin: 0;
  color: var(--text);
  font-size: 0.95rem;
  line-height: 1.5;
}

.key-learning {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.key-learning :global(svg) {
  color: var(--accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.key-learning p {
  margin: 0;
  line-height: 1.6;
}

.key-learning strong {
  color: var(--accent);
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