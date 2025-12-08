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

      <div class="governance-wheel">
        <div class="wheel-center">
          <Icon name="help-circle" :size="32" />
          <p>Who decides?</p>
        </div>

        <div
          v-for="(model, i) in models"
          :key="i"
          class="model-segment"
          :style="getSegmentStyle(i)"
          @mouseenter="activeModel = i"
          @mouseleave="activeModel = null"
        >
          <Icon :name="model.icon" :size="24" />
          <span>{{ model.name }}</span>
        </div>

        <transition name="fade">
          <div class="model-detail" v-if="activeModel !== null">
            <h4>{{ models[activeModel].name }}</h4>
            <p>{{ models[activeModel].desc }}</p>
          </div>
        </transition>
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
    desc: 'One leader makes all decisions'
  },
  {
    icon: 'users',
    name: 'Board',
    desc: 'Small group of elected leaders'
  },
  {
    icon: 'check-square',
    name: 'Consensus',
    desc: 'Everyone must agree'
  },
  {
    icon: 'trending-up',
    name: 'Democracy',
    desc: 'Majority vote wins'
  },
  {
    icon: 'git-branch',
    name: 'Anarchist',
    desc: 'No formal structure'
  },
  {
    icon: 'layers',
    name: 'Hybrid',
    desc: 'Mix of methods'
  }
]

const getSegmentStyle = (index: number) => {
  const angle = (index * 60) - 90
  const x = 50 + 35 * Math.cos(angle * Math.PI / 180)
  const y = 50 + 35 * Math.sin(angle * Math.PI / 180)

  return {
    left: `${x}%`,
    top: `${y}%`,
    transform: 'translate(-50%, -50%)'
  }
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  // Cycle through models for demo
  let currentIndex = 0
  const interval = setInterval(() => {
    activeModel.value = currentIndex
    currentIndex = (currentIndex + 1) % models.length
  }, 1500)

  setTimeout(() => {
    clearInterval(interval)
    activeModel.value = null
    emit('complete')
  }, 9000)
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

.governance-wheel {
  position: relative;
  height: 400px;
  margin-bottom: 32px;
  background: var(--bg-card);
  border-radius: 50%;
}

.wheel-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: var(--accent);
}

.wheel-center p {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  margin: 8px 0 0 0;
}

.model-segment {
  position: absolute;
  width: 80px;
  height: 80px;
  background: var(--bg-elevated);
  border: 2px solid var(--border);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.model-segment:hover {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
  transform: translate(-50%, -50%) scale(1.1);
  z-index: 10;
}

.model-segment span {
  font-size: 0.7rem;
  text-align: center;
}

.model-detail {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  z-index: 20;
}

.model-detail h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent-orange);
  margin: 0 0 8px 0;
}

.model-detail p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-dim);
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

@media (max-width: 600px) {
  .governance-wheel {
    height: 350px;
  }

  .model-segment {
    width: 70px;
    height: 70px;
  }
}
</style>