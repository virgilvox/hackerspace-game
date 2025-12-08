<template>
  <section class="view intro-view">
    <div class="view-content">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CHAPTER 8</span>
        </div>
        <h2 class="chapter-title">Your Sandbox</h2>
      </div>

      <div class="sandbox-intro">
        <div class="intro-message">
          <Icon name="box" :size="32" />
          <h3>Time to Experiment</h3>
          <p>
            You've learned the patterns. You've seen the failures. Now it's your turn
            to build a hackerspace that can survive and thrive.
          </p>
        </div>

        <div class="sandbox-features">
          <div class="feature" v-for="feature in features" :key="feature.name">
            <Icon :name="feature.icon" :size="20" />
            <span>{{ feature.name }}</span>
          </div>
        </div>
      </div>

      <div class="experiment-prompt">
        <Icon name="zap" :size="20" />
        <p>
          What kind of community will you create? What governance will you choose?
          How will you handle conflict? The sandbox is yours to explore.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Start building</span>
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

const features = [
  { icon: 'users', name: 'Mix member archetypes' },
  { icon: 'settings', name: 'Test governance models' },
  { icon: 'zap', name: 'Trigger conflicts' },
  { icon: 'trending-up', name: 'Watch dynamics evolve' }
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
  max-width: 600px;
  width: 100%;
}

.chapter-header {
  text-align: center;
  margin-bottom: 40px;
}

.chapter-num {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent-orange);
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 8px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.chapter-title {
  font-family: 'Space Mono', monospace;
  font-size: clamp(1.8rem, 6vw, 2.5rem);
  color: var(--accent);
  line-height: 1.2;
}

.sandbox-intro {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 32px;
}

.intro-message {
  text-align: center;
  margin-bottom: 32px;
}

.intro-message h3 {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
  margin: 16px 0;
}

.intro-message p {
  line-height: 1.6;
  color: var(--text);
}

.sandbox-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.feature {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent);
  border-radius: 0 6px 6px 0;
}

.experiment-prompt {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.experiment-prompt p {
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