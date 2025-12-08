<template>
  <section class="view question-view">
    <div class="view-content">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CHAPTER 4</span>
        </div>
        <h2 class="chapter-title">The Trust Economy</h2>
      </div>

      <div class="trust-visual">
        <div class="trust-container" @click="toggleTrust">
          <div class="trust-glass" :class="{ broken: isBroken }">
            <div class="trust-fill" :style="{ height: trustLevel + '%' }"></div>
            <div class="crack" v-if="isBroken"></div>
          </div>
          <p class="trust-label">{{ isBroken ? 'Seconds to destroy' : 'Months to build' }}</p>
        </div>
      </div>

      <div class="trust-statements">
        <div class="statement" v-for="(statement, i) in statements" :key="i" :style="{ animationDelay: i * 0.2 + 's' }">
          <Icon name="check" :size="16" />
          <span>{{ statement }}</span>
        </div>
      </div>

      <div class="key-point">
        <Icon name="alert-triangle" :size="20" />
        <p>
          <strong>Trust is asymmetric:</strong> It takes months to build but seconds to destroy.
          One betrayal can shift an entire community's dynamics.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Learn more</span>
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

const trustLevel = ref(80)
const isBroken = ref(false)

const statements = [
  'Trust that tools will be returned',
  'Trust that commitments will be honored',
  'Trust that shared space will be respected',
  'Trust that help will be given when needed'
]

const toggleTrust = () => {
  if (!isBroken.value) {
    isBroken.value = true
    trustLevel.value = 10
    setTimeout(() => {
      isBroken.value = false
      trustLevel.value = 80
    }, 3000)
  }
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
  max-width: 600px;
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

.trust-visual {
  display: flex;
  justify-content: center;
  margin: 48px 0;
}

.trust-container {
  cursor: pointer;
  text-align: center;
}

.trust-glass {
  width: 120px;
  height: 200px;
  border: 3px solid var(--accent);
  border-radius: 0 0 60px 60px;
  position: relative;
  margin: 0 auto 16px;
  overflow: hidden;
  transition: all 0.3s;
}

.trust-glass.broken {
  border-color: var(--accent-red);
  animation: shake 0.5s;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.trust-fill {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, var(--accent), rgba(0, 212, 170, 0.5));
  transition: height 1s ease-out;
}

.crack {
  position: absolute;
  top: 20%;
  left: 30%;
  width: 60%;
  height: 60%;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M30 20 L45 40 L35 60 L50 80' stroke='%23ef476f' stroke-width='2' fill='none'/%3E%3C/svg%3E") no-repeat center;
  animation: appear 0.3s ease-out;
}

@keyframes appear {
  from { opacity: 0; transform: scale(0); }
  to { opacity: 1; transform: scale(1); }
}

.trust-label {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--text-dim);
}

.trust-statements {
  margin-bottom: 32px;
}

.statement {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin: 8px 0;
  background: var(--bg-card);
  border-left: 3px solid var(--accent);
  border-radius: 0 6px 6px 0;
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

.statement span {
  flex: 1;
}

.key-point {
  background: rgba(239, 71, 111, 0.1);
  border: 1px solid rgba(239, 71, 111, 0.3);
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