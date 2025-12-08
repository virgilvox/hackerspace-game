<template>
  <section class="view question-view">
    <div class="view-content">
      <div class="question-mark">?</div>

      <h2 class="question-text">
        Can you build a sustainable community?
      </h2>

      <div class="sub-questions">
        <div class="sub-q" v-for="(q, i) in questions" :key="i" :style="{ animationDelay: i * 0.2 + 's' }">
          {{ q }}
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Let's find out</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const questions = [
  'What happens when builders leave?',
  'How do you handle toxic members?',
  'Who decides what gets built?',
  'Why do communities fail?'
]

const proceed = () => {
  emit('complete')
  emit('next')
}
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
  max-width: 500px;
  width: 100%;
  text-align: center;
}

.question-mark {
  font-size: 120px;
  line-height: 1;
  color: var(--accent-orange);
  margin-bottom: 32px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.1);
    opacity: 1;
  }
}

.question-text {
  font-family: 'Space Mono', monospace;
  font-size: clamp(1.8rem, 6vw, 2.5rem);
  color: var(--accent);
  margin-bottom: 48px;
  line-height: 1.2;
}

.sub-questions {
  margin-bottom: 48px;
}

.sub-q {
  color: var(--text-dim);
  font-size: 1rem;
  margin: 16px 0;
  opacity: 0;
  animation: fadeIn 0.6s ease-out forwards;
}

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: transparent;
  color: var(--accent-orange);
  border: 2px solid var(--accent-orange);
  padding: 16px 32px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.continue-btn:hover {
  background: var(--accent-orange);
  color: var(--bg);
  transform: translateY(-2px);
}
</style>