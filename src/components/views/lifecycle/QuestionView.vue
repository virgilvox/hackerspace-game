<template>
  <section class="view question-view">
    <div class="view-content">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CHAPTER 7</span>
        </div>
        <h2 class="chapter-title">The Lifecycle</h2>
      </div>

      <div class="lifecycle-visual">
        <svg :viewBox="`0 0 ${svgWidth} ${svgHeight}`">
          <!-- Draw the lifecycle curve -->
          <path
            :d="lifecyclePath"
            stroke="var(--accent)"
            stroke-width="3"
            fill="none"
          />

          <!-- Draw phase markers -->
          <g v-for="(phase, i) in phases" :key="i">
            <circle
              :cx="phase.x"
              :cy="phase.y"
              r="8"
              :fill="i <= currentPhase ? 'var(--accent)' : 'var(--border)'"
              stroke="var(--bg)"
              stroke-width="2"
            />
            <text
              :x="phase.x"
              :y="phase.y - 15"
              text-anchor="middle"
              font-family="Space Mono"
              font-size="12"
              fill="var(--text)"
            >
              {{ phase.name }}
            </text>
          </g>

          <!-- Animated dot -->
          <circle
            :cx="animatedX"
            :cy="animatedY"
            r="6"
            fill="var(--accent-orange)"
            class="animated-dot"
          />
        </svg>
      </div>

      <div class="lifecycle-question">
        <Icon name="help-circle" :size="20" />
        <p>
          Every hackerspace follows a predictable lifecycle. Some thrive for decades.
          Others burn out in months. What makes the difference?
        </p>
      </div>

      <div class="phase-info" v-if="phases[currentPhase]">
        <h4>{{ phases[currentPhase].name }}</h4>
        <p>{{ phases[currentPhase].desc }}</p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Explore the journey</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const svgWidth = 400
const svgHeight = 250
const currentPhase = ref(0)
const animatedX = ref(50)
const animatedY = ref(200)

const phases = [
  {
    name: 'Birth',
    x: 50,
    y: 200,
    desc: 'A few dreamers gather with a shared vision'
  },
  {
    name: 'Growth',
    x: 120,
    y: 120,
    desc: 'Energy is high, membership grows, anything seems possible'
  },
  {
    name: 'Peak',
    x: 200,
    y: 50,
    desc: 'Maximum activity, influence, and community impact'
  },
  {
    name: 'Strain',
    x: 280,
    y: 100,
    desc: 'Cracks appear: burnout, conflicts, resource struggles'
  },
  {
    name: 'Crisis',
    x: 350,
    y: 180,
    desc: 'The breaking point - evolve or die'
  }
]

const lifecyclePath = computed(() => {
  const points = phases.map(p => `${p.x},${p.y}`)
  return `M ${points[0]} Q 100,50 ${points[1]} T ${points[2]} Q 300,70 ${points[3]} T ${points[4]}`
})

const animateLifecycle = () => {
  let progress = 0
  const animate = setInterval(() => {
    progress += 0.02
    if (progress > 1) {
      clearInterval(animate)
      return
    }

    // Interpolate position along the curve
    const phaseIndex = Math.floor(progress * (phases.length - 1))
    const localProgress = (progress * (phases.length - 1)) % 1

    if (phaseIndex < phases.length - 1) {
      const from = phases[phaseIndex]
      const to = phases[phaseIndex + 1]
      animatedX.value = from.x + (to.x - from.x) * localProgress
      animatedY.value = from.y + (to.y - from.y) * localProgress
      currentPhase.value = phaseIndex
    }
  }, 30)
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  animateLifecycle()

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

.lifecycle-visual {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.lifecycle-visual svg {
  width: 100%;
  height: 250px;
}

.animated-dot {
  filter: drop-shadow(0 0 8px var(--accent-orange));
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.lifecycle-question {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.lifecycle-question p {
  margin: 0;
  line-height: 1.6;
}

.phase-info {
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent-orange);
  padding: 16px;
  border-radius: 0 8px 8px 0;
  margin-bottom: 24px;
}

.phase-info h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent-orange);
  margin: 0 0 8px 0;
}

.phase-info p {
  margin: 0;
  color: var(--text-dim);
  font-style: italic;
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