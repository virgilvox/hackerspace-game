<template>
  <section class="view archetype-view">
    <div class="view-content">
      <div class="archetype-card" :class="{ revealed }">
        <div class="card-front" @click="reveal">
          <div class="archetype-icon talker">
            <Icon name="message-circle" :size="48" />
          </div>
          <h3 class="archetype-name">THE TALKER</h3>
          <p class="tap-hint">Tap to reveal</p>
        </div>

        <div class="card-details" v-if="revealed">
          <div class="trait-list">
            <div class="trait" v-for="(trait, i) in traits" :key="i" :style="{ animationDelay: i * 0.1 + 's' }">
              <Icon name="check" :size="16" />
              <span>{{ trait }}</span>
            </div>
          </div>

          <div class="archetype-stats">
            <div class="stat-bar">
              <span class="stat-label">Productivity</span>
              <div class="stat-fill" :style="{ width: '25%', background: 'var(--accent)' }"></div>
            </div>
            <div class="stat-bar">
              <span class="stat-label">Drama</span>
              <div class="stat-fill" :style="{ width: '60%', background: 'var(--accent-red)' }"></div>
            </div>
            <div class="stat-bar">
              <span class="stat-label">Authority</span>
              <div class="stat-fill" :style="{ width: '30%', background: 'var(--accent-orange)' }"></div>
            </div>
          </div>

          <div class="insight">
            <Icon name="lightbulb" :size="18" />
            <p><strong>In do-ocracy:</strong> Has little power unless consensus system. Can dominate meetings without contributing work.</p>
          </div>

          <div class="risk">
            <Icon name="alert-triangle" :size="18" />
            <p><strong>Risk:</strong> Bikeshedding: endless debate on trivial matters while important work goes undone.</p>
          </div>
        </div>
      </div>

      <button class="continue-btn" v-if="revealed" @click="proceed">
        <span>Next archetype</span>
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

const revealed = ref(false)

const traits = [
  'Attends every meeting religiously',
  'Has opinions on everything',
  'Rarely finishes projects',
  'Great at generating ideas',
  'Often derails discussions'
]

const reveal = () => {
  if (!revealed.value) {
    revealed.value = true
    setTimeout(() => {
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
  max-width: 500px;
  width: 100%;
}

.archetype-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 32px;
  transition: all 0.5s;
}

.archetype-card.revealed {
  border-color: var(--accent-purple);
  background: rgba(138, 43, 226, 0.05);
}

.card-front {
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.card-front:hover {
  transform: scale(1.02);
}

.archetype-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
}

.archetype-icon.talker {
  background: var(--accent-purple);
}

.archetype-name {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-purple);
  margin-bottom: 12px;
}

.tap-hint {
  color: var(--text-dim);
  font-size: 0.85rem;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

.card-details {
  margin-top: 32px;
  animation: slideUp 0.5s ease-out;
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

.trait-list {
  margin-bottom: 24px;
}

.trait {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  color: var(--text);
  opacity: 0;
  animation: fadeIn 0.4s ease-out forwards;
}

@keyframes fadeIn {
  to { opacity: 1; }
}

.archetype-stats {
  background: var(--bg);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
}

.stat-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 12px 0;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-dim);
  text-transform: uppercase;
  width: 90px;
}

.stat-fill {
  height: 8px;
  border-radius: 4px;
  transition: width 0.8s ease-out;
}

.insight, .risk {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 16px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.insight {
  border-left: 3px solid var(--accent-purple);
}

.risk {
  border-left: 3px solid var(--accent-red);
}

.insight p, .risk p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 14px 28px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 32px auto 0;
  animation: slideUp 0.5s ease-out 0.5s both;
}

.continue-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
}
</style>