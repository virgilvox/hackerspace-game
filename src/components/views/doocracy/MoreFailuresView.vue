<template>
  <section class="view failures-view">
    <div class="view-content">
      <h3 class="section-title">More Do-ocracy Failures</h3>

      <div class="failure-cards">
        <div class="failure-card" v-for="failure in failures" :key="failure.name" @click="selectFailure(failure)">
          <div class="failure-header">
            <Icon :name="failure.icon" :size="32" />
            <h4>{{ failure.name }}</h4>
          </div>

          <p class="failure-desc">{{ failure.desc }}</p>

          <transition name="fade">
            <div class="failure-example" v-if="selected === failure.name">
              <Icon name="alert-circle" :size="16" />
              <p>{{ failure.example }}</p>
            </div>
          </transition>
        </div>
      </div>

      <div class="insight-box">
        <Icon name="lightbulb" :size="18" />
        <p>
          <strong>Pattern:</strong> Do-ocracy works great for reversible decisions with clear ownership.
          It fails for irreversible actions, shared resources, and invisible labor.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Best practices</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const selected = ref<string | null>(null)

const failures = [
  {
    name: 'Glamour Bias',
    icon: 'sparkles',
    desc: 'Fun, visible tasks get done. Boring essentials pile up.',
    example: 'Everyone wants to build the robot. Nobody wants to clean the bathroom or pay the insurance.'
  },
  {
    name: 'Invisible Labor',
    icon: 'eye-off',
    desc: 'Critical work goes unnoticed and unrewarded.',
    example: 'Sarah quietly maintains the member database for years. When she burns out, nobody knows how it works.'
  },
  {
    name: 'Irreversibility Trap',
    icon: 'undo',
    desc: "Can't undo certain actions, even if they were mistakes.",
    example: 'Jim throws out "junk" that was actually someone\'s project parts. Trust is broken, parts are gone forever.'
  }
]

const selectFailure = (failure: any) => {
  selected.value = selected.value === failure.name ? null : failure.name
}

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
  font-size: 1.8rem;
  color: var(--accent-red);
  text-align: center;
  margin-bottom: 32px;
}

.failure-cards {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.failure-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.failure-card:hover {
  border-color: var(--accent-red);
  transform: translateY(-2px);
}

.failure-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
}

.failure-header h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-red);
  margin: 0;
}

.failure-desc {
  color: var(--text);
  margin: 0 0 12px 0;
  line-height: 1.5;
}

.failure-example {
  background: rgba(239, 71, 111, 0.1);
  border-left: 3px solid var(--accent-red);
  padding: 12px 16px;
  margin-top: 12px;
  border-radius: 0 4px 4px 0;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  animation: slideDown 0.3s ease-out;
}

.failure-example p {
  margin: 0;
  font-size: 0.9rem;
  font-style: italic;
  line-height: 1.5;
}

@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 200px;
  }
}

.insight-box {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.insight-box p {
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

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>