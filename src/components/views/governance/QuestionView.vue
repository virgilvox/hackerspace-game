<template>
  <section class="view question-view">
    <div class="view-content">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CHAPTER 6</span>
        </div>
        <h2 class="chapter-title">Governance Models</h2>
      </div>

      <div class="governance-models">
        <div class="models-grid">
          <div
            v-for="(model, i) in models"
            :key="i"
            class="model-card"
            :class="{ active: activeModel === i }"
            @mouseenter="setActiveModel(i)"
            @mouseleave="clearActiveModel"
            @click="toggleModel(i)"
          >
            <div class="model-icon">
              <Icon :name="model.icon" :size="32" />
            </div>
            <h4 class="model-name">{{ model.name }}</h4>
            <p class="model-desc" v-show="activeModel === i">{{ model.desc }}</p>
            <div class="model-pros-cons" v-show="activeModel === i">
              <div class="pros">
                <span class="label">✓</span>
                <span>{{ model.pro }}</span>
              </div>
              <div class="cons">
                <span class="label">✗</span>
                <span>{{ model.con }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="governance-question">
        <p>
          Every community needs a way to make decisions. But which model fits your culture?
          And what happens when the model breaks?
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Explore models</span>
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

const activeModel = ref<number | null>(null)

const models = [
  {
    icon: 'crown',
    name: 'Benevolent Dictator',
    desc: 'One leader makes all decisions',
    pro: 'Fast decisions',
    con: 'Single point of failure'
  },
  {
    icon: 'users',
    name: 'Board',
    desc: 'Small group of elected leaders',
    pro: 'Balanced perspectives',
    con: 'Can become clique'
  },
  {
    icon: 'check-square',
    name: 'Consensus',
    desc: 'Everyone must agree',
    pro: 'Full buy-in',
    con: 'Painfully slow'
  },
  {
    icon: 'trending-up',
    name: 'Democracy',
    desc: 'Majority vote wins',
    pro: 'Fair representation',
    con: 'Minorities ignored'
  },
  {
    icon: 'git-branch',
    name: 'Anarchist',
    desc: 'No formal structure',
    pro: 'Maximum freedom',
    con: 'Chaos prone'
  },
  {
    icon: 'layers',
    name: 'Hybrid',
    desc: 'Mix of methods',
    pro: 'Flexible approach',
    con: 'Complex rules'
  }
]

const setActiveModel = (index: number) => {
  activeModel.value = index
}

const clearActiveModel = () => {
  activeModel.value = null
}

const toggleModel = (index: number) => {
  if (activeModel.value === index) {
    activeModel.value = null
  } else {
    activeModel.value = index
  }
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  // Brief demo cycle, then let user interact
  let currentIndex = 0
  let demoRunning = true

  const interval = setInterval(() => {
    if (demoRunning) {
      activeModel.value = currentIndex
      currentIndex = (currentIndex + 1) % models.length
    }
  }, 1200)

  // Stop demo after 3 cycles to let user interact
  setTimeout(() => {
    demoRunning = false
    activeModel.value = null
    emit('complete')
  }, 7200)

  // Stop demo immediately if user starts interacting
  const stopDemo = () => {
    if (demoRunning) {
      demoRunning = false
      clearInterval(interval)
    }
  }

  // Add event listeners to detect user interaction
  document.addEventListener('click', stopDemo, { once: true })
  document.addEventListener('touchstart', stopDemo, { once: true })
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

.governance-models {
  margin-bottom: 32px;
}

.models-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.model-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
}

.model-card:hover {
  border-color: var(--accent-orange);
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(255, 107, 53, 0.2);
}

.model-card.active {
  border-color: var(--accent);
  background: var(--bg-elevated);
  box-shadow: 0 8px 32px rgba(0, 212, 170, 0.3);
}

.model-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 12px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
  transition: all 0.3s;
}

.model-card:hover .model-icon {
  background: var(--accent-orange);
  transform: scale(1.1);
}

.model-card.active .model-icon {
  background: var(--accent);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.model-name {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--text);
  margin: 0 0 8px 0;
}

.model-desc {
  font-size: 0.9rem;
  color: var(--text-dim);
  margin: 0 0 12px 0;
  min-height: 20px;
}

.model-pros-cons {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 0.85rem;
}

.pros, .cons {
  display: flex;
  align-items: center;
  gap: 8px;
  text-align: left;
}

.pros .label {
  color: var(--accent);
  font-weight: bold;
}

.cons .label {
  color: var(--accent-red);
  font-weight: bold;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.governance-question {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 32px;
}

.governance-question p {
  margin: 0;
  line-height: 1.6;
  text-align: center;
  font-size: 1.05rem;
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

@media (max-width: 768px) {
  .models-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .models-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .model-card {
    padding: 16px;
  }

  .model-icon {
    width: 48px;
    height: 48px;
  }
}
</style>