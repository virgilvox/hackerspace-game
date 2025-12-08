<template>
  <section class="view question-view">
    <div class="view-content">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CHAPTER 3</span>
        </div>
        <h2 class="chapter-title">Do-ocracy</h2>
      </div>

      <div class="question-container">
        <div class="big-question">Who decides what gets done?</div>

        <div class="options" @click="selectOption">
          <div
            v-for="option in options"
            :key="option.id"
            class="option-card"
            :class="{ selected: selected === option.id, correct: revealed && option.correct, wrong: revealed && selected === option.id && !option.correct }"
            :data-option="option.id"
          >
            <Icon :name="option.icon" :size="32" />
            <h4>{{ option.title }}</h4>
            <p v-if="revealed">{{ option.feedback }}</p>
          </div>
        </div>

        <transition name="fade">
          <div class="answer-reveal" v-if="revealed">
            <Icon name="lightbulb" :size="20" />
            <p>
              <strong>In do-ocracy:</strong> The person doing the work has authority over that work.
              No committees, no votes, just action.
            </p>
          </div>
        </transition>
      </div>

      <button class="continue-btn" v-if="revealed" @click="proceed">
        <span>Learn more</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const selected = ref<string | null>(null)
const revealed = ref(false)

const options = [
  {
    id: 'committee',
    icon: 'users',
    title: 'A Committee',
    feedback: 'Too slow! Committees debate endlessly.',
    correct: false
  },
  {
    id: 'vote',
    icon: 'vote',
    title: 'Everyone Votes',
    feedback: 'Inefficient for daily decisions.',
    correct: false
  },
  {
    id: 'doer',
    icon: 'zap',
    title: 'Whoever Does It',
    feedback: '✅ Correct! Action creates authority.',
    correct: true
  },
  {
    id: 'leader',
    icon: 'crown',
    title: 'The Leader',
    feedback: 'What leader? This is anarchy!',
    correct: false
  }
]

const selectOption = (e: MouseEvent) => {
  if (revealed.value) return

  const target = (e.target as HTMLElement).closest('.option-card')
  if (target) {
    selected.value = target.dataset.option || null
    setTimeout(() => {
      revealed.value = true
      emit('complete')
    }, 500)
  }
}

const proceed = () => {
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
  max-width: 700px;
  width: 100%;
}

.chapter-header {
  text-align: center;
  margin-bottom: 32px;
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

.big-question {
  font-family: 'Space Mono', monospace;
  font-size: clamp(1.4rem, 4vw, 1.8rem);
  color: var(--accent-orange);
  text-align: center;
  margin-bottom: 32px;
}

.options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}

.option-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.option-card:hover:not(.selected) {
  border-color: var(--accent-orange);
  transform: translateY(-2px);
}

.option-card.selected {
  border-color: var(--accent-orange);
  background: rgba(255, 107, 53, 0.1);
}

.option-card.correct {
  border-color: var(--accent);
  background: rgba(0, 212, 170, 0.1);
}

.option-card.wrong {
  border-color: var(--accent-red);
  background: rgba(239, 71, 111, 0.1);
}

.option-card h4 {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  margin: 12px 0 8px;
}

.option-card p {
  font-size: 0.85rem;
  color: var(--text-dim);
  margin: 0;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.answer-reveal {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.answer-reveal p {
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
  animation: slideUp 0.5s ease-out;
}

.continue-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@media (max-width: 600px) {
  .options {
    grid-template-columns: 1fr;
  }
}
</style>