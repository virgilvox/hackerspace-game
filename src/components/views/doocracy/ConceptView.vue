<template>
  <section class="view concept-view">
    <div class="view-content">
      <h3 class="section-title">Authority Through Action</h3>

      <div class="concept-visual">
        <div class="flow-diagram">
          <div class="flow-step" v-for="(step, i) in steps" :key="i" :style="{ animationDelay: i * 0.3 + 's' }">
            <div class="step-icon">
              <Icon :name="step.icon" :size="32" />
            </div>
            <div class="step-text">{{ step.text }}</div>
            <Icon name="arrow-down" :size="20" v-if="i < steps.length - 1" class="arrow" />
          </div>
        </div>
      </div>

      <div class="examples">
        <div class="example-card" v-for="example in examples" :key="example.title">
          <Icon :name="example.icon" :size="20" />
          <div>
            <strong>{{ example.title }}</strong>
            <p>{{ example.desc }}</p>
          </div>
        </div>
      </div>

      <div class="key-point">
        <Icon name="key" :size="20" />
        <p>
          <strong>Core principle:</strong> The person doing the work has authority over that work.
          Non-coercive power that ends when the doing stops.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>See it in action</span>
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

const steps = [
  { icon: 'eye', text: 'See something that needs doing' },
  { icon: 'hand', text: 'Take initiative to do it' },
  { icon: 'wrench', text: 'Gain authority through action' },
  { icon: 'users', text: 'Others respect your ownership' }
]

const examples = [
  {
    icon: 'utensils',
    title: 'Food Pool',
    desc: 'Person running it decides what food to buy'
  },
  {
    icon: 'zap',
    title: 'Laser Cutter',
    desc: 'Maintainer sets the usage rules'
  },
  {
    icon: 'calendar',
    title: 'Events',
    desc: 'Organizer chooses format and schedule'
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

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 32px;
}

.concept-visual {
  margin-bottom: 32px;
}

.flow-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.flow-step {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 8px;
  width: 100%;
  max-width: 400px;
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

.step-icon {
  width: 48px;
  height: 48px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
  flex-shrink: 0;
}

.step-text {
  flex: 1;
}

.arrow {
  color: var(--accent-orange);
  margin: 8px 0;
}

.examples {
  display: grid;
  gap: 12px;
  margin-bottom: 24px;
}

.example-card {
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent-orange);
  padding: 12px 16px;
  border-radius: 0 4px 4px 0;
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.example-card strong {
  color: var(--accent-orange);
  display: block;
  margin-bottom: 4px;
}

.example-card p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-dim);
}

.key-point {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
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