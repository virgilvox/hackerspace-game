<template>
  <section class="view escalation-view">
    <div class="view-content">
      <h3 class="section-title">The Escalation Ladder</h3>

      <div class="escalation-container">
        <div class="ladder">
          <div
            v-for="(rung, i) in rungs"
            :key="i"
            class="rung"
            :class="{
              active: currentRung >= i,
              current: currentRung === i
            }"
          >
            <div class="rung-number">{{ i + 1 }}</div>
            <div class="rung-content">
              <h4>{{ rung.level }}</h4>
              <p>{{ rung.behavior }}</p>
            </div>
            <div class="rung-example" v-if="currentRung === i">
              <Icon name="message-circle" :size="14" />
              <span>"{{ rung.example }}"</span>
            </div>
          </div>
        </div>

        <div class="controls">
          <button @click="climbUp" :disabled="climbing || currentRung >= rungs.length - 1">
            <Icon name="trending-up" :size="20" />
            <span>Escalate</span>
          </button>
          <button @click="climbDown" :disabled="climbing || currentRung <= 0">
            <Icon name="trending-down" :size="20" />
            <span>De-escalate</span>
          </button>
        </div>
      </div>

      <div class="warning-box" v-if="currentRung >= 4">
        <Icon name="alert-triangle" :size="20" />
        <p>
          <strong>Danger Zone:</strong> At this level, permanent damage occurs.
          Members leave, trust breaks, community fragments.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Resolution methods</span>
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

const currentRung = ref(0)
const climbing = ref(false)

const rungs = [
  {
    level: 'Disagreement',
    behavior: 'Different opinions expressed respectfully',
    example: 'I think we should focus on electronics, not woodworking.'
  },
  {
    level: 'Debate',
    behavior: 'Arguing positions with facts and logic',
    example: 'Your idea won\'t work because we don\'t have the budget.'
  },
  {
    level: 'Contest',
    behavior: 'Competition for being right, winning matters',
    example: 'That\'s the stupidest thing I\'ve heard. Let me explain why...'
  },
  {
    level: 'Campaign',
    behavior: 'Building coalitions, us vs them mentality',
    example: 'We need to vote these people out. They\'re ruining everything.'
  },
  {
    level: 'Attack',
    behavior: 'Personal attacks, trying to hurt opponents',
    example: 'You\'ve always been incompetent. Remember when you...'
  },
  {
    level: 'War',
    behavior: 'Destroy the enemy at any cost',
    example: 'I\'ll make sure you never show your face here again.'
  }
]

const climbUp = () => {
  if (currentRung.value >= rungs.length - 1) return
  climbing.value = true
  setTimeout(() => {
    currentRung.value++
    climbing.value = false
  }, 300)
}

const climbDown = () => {
  if (currentRung.value <= 0) return
  climbing.value = true
  setTimeout(() => {
    currentRung.value--
    climbing.value = false
  }, 300)
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  // Auto-climb demonstration
  const demo = setInterval(() => {
    if (currentRung.value < 3) {
      climbUp()
    } else {
      clearInterval(demo)
    }
  }, 2000)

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
  margin-bottom: 32px;
}

.escalation-container {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.ladder {
  margin-bottom: 24px;
}

.rung {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 12px;
  margin: 8px 0;
  border-radius: 8px;
  transition: all 0.3s;
  opacity: 0.5;
}

.rung.active {
  opacity: 1;
}

.rung.current {
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent-red);
}

.rung-number {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  background: var(--border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Space Mono', monospace;
  font-weight: bold;
  transition: all 0.3s;
}

.rung.active .rung-number {
  background: var(--accent-orange);
  color: var(--bg);
}

.rung.current .rung-number {
  background: var(--accent-red);
  color: var(--bg);
}

.rung-content {
  flex: 1;
}

.rung-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--text);
  margin: 0 0 4px 0;
}

.rung.current h4 {
  color: var(--accent-red);
}

.rung-content p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-dim);
}

.rung-example {
  grid-column: 2 / -1;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(239, 71, 111, 0.1);
  border-radius: 6px;
  margin-top: 8px;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.rung-example span {
  font-style: italic;
  font-size: 0.85rem;
}

.controls {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.controls button {
  font-family: 'Space Mono', monospace;
  background: var(--bg-elevated);
  color: var(--text);
  border: 1px solid var(--border);
  padding: 10px 20px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 6px;
}

.controls button:hover:not(:disabled) {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
}

.controls button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.warning-box {
  background: rgba(239, 71, 111, 0.1);
  border: 2px solid rgba(239, 71, 111, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; }
}

.warning-box p {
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