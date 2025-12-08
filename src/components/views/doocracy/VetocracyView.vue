<template>
  <section class="view vetocracy-view">
    <div class="view-content">
      <h3 class="section-title">Failure Mode: Vetocracy</h3>

      <div class="scenario-box">
        <div class="characters">
          <div class="character doer">
            <Icon name="wrench" :size="48" />
            <span>Alice (Builder)</span>
            <div class="speech" v-if="step >= 1">
              "I'll reorganize the workshop for better workflow"
            </div>
          </div>

          <div class="vs">VS</div>

          <div class="character blocker">
            <Icon name="ban" :size="48" />
            <span>Bob (Talker)</span>
            <div class="speech" v-if="step >= 2">
              "I don't like how you're doing it!"
            </div>
          </div>
        </div>

        <div class="timeline">
          <div class="timeline-step" :class="{ active: step >= 1 }" @click="setStep(1)">
            <span class="step-num">1</span>
            <p>Alice spends weekend reorganizing</p>
          </div>
          <div class="timeline-step" :class="{ active: step >= 2 }" @click="setStep(2)">
            <span class="step-num">2</span>
            <p>Bob complains but won't help</p>
          </div>
          <div class="timeline-step" :class="{ active: step >= 3 }" @click="setStep(3)">
            <span class="step-num">3</span>
            <p>Work stops, nothing improves</p>
          </div>
        </div>

        <transition name="fade">
          <div class="outcome" v-if="step >= 3">
            <Icon name="alert-triangle" :size="20" />
            <p><strong>Result:</strong> Someone who does NO work blocks someone who DOES work. Alice gets frustrated and stops contributing.</p>
          </div>
        </transition>
      </div>

      <div class="key-point">
        <Icon name="key" :size="20" />
        <p>
          <strong>The Problem:</strong> In pure do-ocracy, anyone can veto by simply refusing to do.
          This gives power to obstructionists who contribute nothing.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>More failures</span>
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

const step = ref(0)

const setStep = (n: number) => {
  step.value = n
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  // Auto-play the scenario
  setTimeout(() => setStep(1), 1000)
  setTimeout(() => setStep(2), 2500)
  setTimeout(() => setStep(3), 4000)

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

.scenario-box {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
}

.characters {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-bottom: 32px;
}

.character {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.character.doer {
  color: var(--accent);
}

.character.blocker {
  color: var(--accent-red);
}

.character span {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
}

.speech {
  background: var(--bg-elevated);
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 0.85rem;
  max-width: 180px;
  text-align: center;
  position: relative;
  animation: fadeIn 0.5s ease-out;
}

.speech::before {
  content: '';
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 8px solid var(--bg-elevated);
}

.vs {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.timeline-step {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  background: var(--bg);
  border-radius: 8px;
  cursor: pointer;
  opacity: 0.5;
  transition: all 0.3s;
}

.timeline-step.active {
  opacity: 1;
  border-left: 3px solid var(--accent-orange);
}

.step-num {
  width: 32px;
  height: 32px;
  background: var(--accent-orange);
  color: var(--bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Space Mono', monospace;
  font-weight: 700;
}

.timeline-step p {
  margin: 0;
  flex: 1;
}

.outcome {
  background: rgba(239, 71, 111, 0.1);
  border: 1px solid rgba(239, 71, 111, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  animation: slideUp 0.5s ease-out;
}

.outcome p {
  margin: 0;
  line-height: 1.6;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

.key-point {
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent-red);
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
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

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@media (max-width: 600px) {
  .characters {
    flex-direction: column;
    gap: 24px;
  }

  .vs {
    transform: rotate(90deg);
  }

  .speech {
    max-width: 250px;
  }
}
</style>