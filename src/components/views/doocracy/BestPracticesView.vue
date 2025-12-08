<template>
  <section class="view practices-view">
    <div class="view-content">
      <h3 class="section-title">Making Do-ocracy Work</h3>

      <div class="practices-grid">
        <div
          v-for="(practice, i) in practices"
          :key="i"
          class="practice-card"
          :style="{ animationDelay: i * 0.2 + 's' }"
        >
          <div class="practice-icon">
            <Icon :name="practice.icon" :size="32" />
          </div>
          <h4>{{ practice.title }}</h4>
          <p>{{ practice.desc }}</p>
        </div>
      </div>

      <div class="success-formula">
        <h4>The Formula</h4>
        <div class="formula-parts">
          <div class="formula-part">
            <Icon name="check-circle" :size="24" />
            <span>Clear ownership</span>
          </div>
          <div class="formula-plus">+</div>
          <div class="formula-part">
            <Icon name="shield" :size="24" />
            <span>Guardrails for big decisions</span>
          </div>
          <div class="formula-plus">+</div>
          <div class="formula-part">
            <Icon name="heart" :size="24" />
            <span>Recognition for boring work</span>
          </div>
        </div>
      </div>

      <div class="key-learning">
        <Icon name="star" :size="20" />
        <p>
          <strong>Remember:</strong> Do-ocracy thrives when builders are present and appreciated.
          It collapses when talkers block without contributing, or when no one wants the unglamorous tasks.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Next Chapter: Trust</span>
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

const practices = [
  {
    icon: 'eye',
    title: 'Make Work Visible',
    desc: 'Public task boards, progress updates, and celebrations for completed work'
  },
  {
    icon: 'gift',
    title: 'Reward Boring Tasks',
    desc: 'Extra recognition, perks, or rotation systems for essential but unglamorous work'
  },
  {
    icon: 'users',
    title: 'Consensus for Big Changes',
    desc: 'Irreversible decisions need group input, not just individual action'
  },
  {
    icon: 'book',
    title: 'Document Everything',
    desc: 'Written processes prevent knowledge loss when key people leave'
  },
  {
    icon: 'rotate-cw',
    title: 'Rotate Responsibilities',
    desc: 'Share critical tasks to prevent burnout and spread knowledge'
  },
  {
    icon: 'handshake',
    title: 'Clear Handoffs',
    desc: 'Explicit transfer of ownership when someone steps back'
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

.practices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.practice-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  text-align: center;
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

.practice-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
}

.practice-card h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0 0 12px 0;
}

.practice-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-dim);
}

.success-formula {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.success-formula h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent);
  text-align: center;
  margin: 0 0 20px 0;
}

.formula-parts {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.formula-part {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: var(--bg-card);
  border-radius: 8px;
}

.formula-part span {
  font-size: 0.85rem;
  text-align: center;
}

.formula-plus {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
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

@media (max-width: 600px) {
  .practices-grid {
    grid-template-columns: 1fr;
  }

  .formula-parts {
    flex-direction: column;
  }

  .formula-plus {
    transform: rotate(90deg);
  }
}
</style>