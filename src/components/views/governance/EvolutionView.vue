<template>
  <section class="view evolution-view">
    <div class="view-content">
      <h3 class="section-title">Governance Evolution</h3>

      <div class="evolution-timeline">
        <div class="timeline-track"></div>
        <div
          v-for="(stage, i) in stages"
          :key="i"
          class="stage-node"
          :class="{ active: currentStage >= i, current: currentStage === i }"
          @click="setStage(i)"
        >
          <div class="stage-marker">
            <Icon :name="stage.icon" :size="20" />
          </div>
          <div class="stage-content">
            <h4>{{ stage.phase }}</h4>
            <p class="stage-desc">{{ stage.desc }}</p>
            <div class="stage-details" v-if="currentStage === i">
              <div class="detail">
                <strong>Governance:</strong> {{ stage.governance }}
              </div>
              <div class="detail">
                <strong>Challenge:</strong> {{ stage.challenge }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="evolution-principles">
        <h4>Evolution Principles</h4>
        <div class="principle" v-for="principle in principles" :key="principle">
          <Icon name="check-circle" :size="18" />
          <span>{{ principle }}</span>
        </div>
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

const currentStage = ref(0)

const stages = [
  {
    phase: 'Founding (0-6 months)',
    icon: 'zap',
    desc: 'Small group with shared vision',
    governance: 'Informal consensus or founder-led',
    challenge: 'Getting anything started'
  },
  {
    phase: 'Growth (6-18 months)',
    icon: 'trending-up',
    desc: 'New members bring new ideas',
    governance: 'Need basic rules and processes',
    challenge: 'Maintaining culture while scaling'
  },
  {
    phase: 'Conflict (1-2 years)',
    icon: 'zap',
    desc: 'Different visions clash',
    governance: 'Formal structure becomes necessary',
    challenge: 'Power struggles and identity crisis'
  },
  {
    phase: 'Maturity (2-5 years)',
    icon: 'award',
    desc: 'Stable membership and processes',
    governance: 'Refined model fitting the community',
    challenge: 'Avoiding stagnation'
  },
  {
    phase: 'Renewal or Decline (5+ years)',
    icon: 'refresh-cw',
    desc: 'Reinvent or fade away',
    governance: 'Major restructuring needed',
    challenge: 'Founder departure, changing times'
  }
]

const principles = [
  'Start simple, add complexity only when needed',
  'Document decisions and why they were made',
  'Build in regular review and revision processes',
  'Plan succession before you need it',
  'Match governance to your actual culture, not ideal culture'
]

const setStage = (index: number) => {
  currentStage.value = index
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  // Animate through stages
  const animate = setInterval(() => {
    if (currentStage.value < stages.length - 1) {
      currentStage.value++
    } else {
      clearInterval(animate)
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
  margin-bottom: 40px;
}

.evolution-timeline {
  position: relative;
  margin-bottom: 40px;
  padding: 20px 0;
}

.timeline-track {
  position: absolute;
  top: 40px;
  left: 30px;
  right: 30px;
  height: 2px;
  background: var(--border);
}

.stage-node {
  margin-bottom: 80px;
  padding-left: 60px;
  position: relative;
  cursor: pointer;
  opacity: 0.5;
  transition: all 0.3s;
}

.stage-node.active {
  opacity: 1;
}

.stage-node:last-child {
  margin-bottom: 0;
}

.stage-marker {
  position: absolute;
  left: 20px;
  top: 0;
  width: 40px;
  height: 40px;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.stage-node.active .stage-marker {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--bg);
}

.stage-node.current .stage-marker {
  transform: scale(1.2);
  box-shadow: 0 0 0 8px rgba(0, 212, 170, 0.2);
}

.stage-content {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.3s;
}

.stage-node.current .stage-content {
  border-color: var(--accent);
  background: var(--bg-elevated);
}

.stage-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0 0 8px 0;
}

.stage-desc {
  margin: 0 0 12px 0;
  color: var(--text-dim);
  font-style: italic;
}

.stage-details {
  padding-top: 12px;
  border-top: 1px solid var(--border);
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 100px;
  }
}

.detail {
  margin: 8px 0;
  font-size: 0.9rem;
}

.detail strong {
  color: var(--accent);
  margin-right: 4px;
}

.evolution-principles {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
}

.evolution-principles h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent);
  margin: 0 0 16px 0;
}

.principle {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 12px 0;
}

.principle span {
  line-height: 1.5;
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