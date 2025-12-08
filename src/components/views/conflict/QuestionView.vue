<template>
  <section class="view question-view">
    <div class="view-content">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CHAPTER 5</span>
        </div>
        <h2 class="chapter-title">Conflict Resolution</h2>
      </div>

      <div class="conflict-visual">
        <div class="conflict-stages">
          <div
            v-for="(stage, i) in stages"
            :key="i"
            class="stage"
            :class="{ active: currentStage === i }"
            @click="setStage(i)"
          >
            <div class="stage-icon">
              <Icon :name="stage.icon" :size="24" />
            </div>
            <h4>{{ stage.name }}</h4>
            <p>{{ stage.desc }}</p>
            <div class="stage-bar">
              <div class="stage-fill" :style="{ width: stage.intensity + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="conflict-question">
        <Icon name="help-circle" :size="20" />
        <p>
          What happens when the Builder and the Talker clash over project direction?
          When the Old Guard blocks the New Blood's ideas?
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Explore conflicts</span>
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

const currentStage = ref(0)

const stages = [
  {
    icon: 'message-square',
    name: 'Disagreement',
    desc: 'Different opinions emerge',
    intensity: 30
  },
  {
    icon: 'zap',
    name: 'Tension',
    desc: 'Emotions start rising',
    intensity: 60
  },
  {
    icon: 'alert-triangle',
    name: 'Conflict',
    desc: 'Open confrontation',
    intensity: 85
  },
  {
    icon: 'x-circle',
    name: 'Crisis',
    desc: 'Community at risk',
    intensity: 100
  }
]

const setStage = (index: number) => {
  currentStage.value = index
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  // Animate through stages
  let stage = 0
  const interval = setInterval(() => {
    stage = (stage + 1) % stages.length
    currentStage.value = stage
  }, 2000)

  setTimeout(() => {
    clearInterval(interval)
    emit('complete')
  }, 8000)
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

.conflict-visual {
  margin-bottom: 32px;
}

.conflict-stages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}

.stage {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.stage:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.stage.active {
  border-color: var(--accent-red);
  background: var(--bg-elevated);
}

.stage-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  background: var(--border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.stage.active .stage-icon {
  background: var(--accent-red);
  color: var(--bg);
}

.stage h4 {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--text);
  margin: 0 0 8px 0;
}

.stage p {
  font-size: 0.8rem;
  color: var(--text-dim);
  margin: 0 0 12px 0;
}

.stage-bar {
  height: 4px;
  background: var(--bg-elevated);
  border-radius: 2px;
  overflow: hidden;
}

.stage-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-orange), var(--accent-red));
  transition: width 0.5s ease-out;
}

.conflict-question {
  background: rgba(239, 71, 111, 0.1);
  border: 1px solid rgba(239, 71, 111, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.conflict-question p {
  margin: 0;
  line-height: 1.6;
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
  .conflict-stages {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>