<template>
  <section class="view spiral-view">
    <div class="view-content">
      <h3 class="section-title">The Burnout Spiral</h3>

      <div class="spiral-container" @click="startSpiral">
        <svg :viewBox="`0 0 ${svgSize} ${svgSize}`">
          <!-- Draw spiral -->
          <path
            v-for="(segment, i) in spiralSegments"
            :key="i"
            :d="segment.path"
            :stroke="segment.color"
            stroke-width="3"
            fill="none"
            :opacity="segment.active ? 1 : 0.3"
          />

          <!-- Draw stage labels -->
          <g v-for="(stage, i) in spiralStages" :key="i">
            <circle
              :cx="stage.x"
              :cy="stage.y"
              r="25"
              :fill="i <= currentStage ? 'var(--accent-red)' : 'var(--bg-card)'"
              :stroke="i <= currentStage ? 'var(--accent-red)' : 'var(--border)'"
              stroke-width="2"
            />
            <text
              :x="stage.x"
              :y="stage.y + 4"
              text-anchor="middle"
              font-family="Space Mono"
              font-size="10"
              :fill="i <= currentStage ? 'var(--bg)' : 'var(--text)'"
            >
              {{ i + 1 }}
            </text>
          </g>

          <!-- Center message -->
          <text
            :x="svgSize / 2"
            :y="svgSize / 2"
            text-anchor="middle"
            font-family="Space Mono"
            font-size="14"
            fill="var(--accent-red)"
            v-if="spiralComplete"
          >
            BURNOUT
          </text>
        </svg>

        <div class="click-hint" v-if="!spiralStarted">
          Click to watch the spiral
        </div>
      </div>

      <div class="stage-descriptions">
        <div
          v-for="(stage, i) in spiralStages"
          :key="i"
          class="stage-desc"
          :class="{ active: i === currentStage, passed: i < currentStage }"
        >
          <div class="stage-num">{{ i + 1 }}</div>
          <div class="stage-content">
            <h4>{{ stage.title }}</h4>
            <p>{{ stage.desc }}</p>
          </div>
        </div>
      </div>

      <div class="warning-box" v-if="spiralComplete">
        <Icon name="alert-triangle" :size="20" />
        <p>
          <strong>The pattern is predictable:</strong> Overcommitment → exhaustion →
          resentment → withdrawal → collapse. Break the cycle early or lose everything.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Prevention strategies</span>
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

const svgSize = 300
const spiralStarted = ref(false)
const spiralComplete = ref(false)
const currentStage = ref(-1)

const spiralStages = [
  {
    title: 'Enthusiasm',
    desc: 'Taking on every project, saying yes to everything',
    x: 150,
    y: 50,
  },
  {
    title: 'Overload',
    desc: 'Too many commitments, starting to feel the strain',
    x: 220,
    y: 100,
  },
  {
    title: 'Exhaustion',
    desc: 'Physical and mental fatigue sets in',
    x: 210,
    y: 180,
  },
  {
    title: 'Cynicism',
    desc: 'Resentment builds: "Why am I the only one doing anything?"',
    x: 150,
    y: 220,
  },
  {
    title: 'Detachment',
    desc: 'Stop caring, stop showing up',
    x: 90,
    y: 180,
  },
  {
    title: 'Departure',
    desc: 'Leave the community entirely',
    x: 80,
    y: 100,
  }
]

const spiralSegments = computed(() => {
  const segments = []
  const centerX = svgSize / 2
  const centerY = svgSize / 2
  const maxRadius = svgSize / 2 - 30

  for (let i = 0; i < 6; i++) {
    const startAngle = i * 60
    const endAngle = (i + 1) * 60
    const startRadius = maxRadius - (i * 15)
    const endRadius = maxRadius - ((i + 1) * 15)

    const startX = centerX + startRadius * Math.cos(startAngle * Math.PI / 180)
    const startY = centerY + startRadius * Math.sin(startAngle * Math.PI / 180)
    const endX = centerX + endRadius * Math.cos(endAngle * Math.PI / 180)
    const endY = centerY + endRadius * Math.sin(endAngle * Math.PI / 180)

    segments.push({
      path: `M ${startX} ${startY} A ${startRadius} ${startRadius} 0 0 1 ${endX} ${endY}`,
      color: `hsl(${350 - i * 20}, 70%, 50%)`,
      active: i <= currentStage.value
    })
  }

  return segments
})

const startSpiral = () => {
  if (spiralStarted.value) return
  spiralStarted.value = true

  let stage = 0
  const interval = setInterval(() => {
    currentStage.value = stage
    stage++

    if (stage >= spiralStages.length) {
      clearInterval(interval)
      spiralComplete.value = true
    }
  }, 800)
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
  font-size: 2rem;
  color: var(--accent-red);
  text-align: center;
  margin-bottom: 32px;
}

.spiral-container {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
  cursor: pointer;
  position: relative;
}

.spiral-container svg {
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
  display: block;
}

.click-hint {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.9rem;
  color: var(--text-dim);
  font-style: italic;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.stage-descriptions {
  display: grid;
  gap: 12px;
  margin-bottom: 32px;
}

.stage-desc {
  display: flex;
  gap: 16px;
  padding: 12px;
  background: var(--bg-card);
  border-left: 3px solid var(--border);
  border-radius: 0 8px 8px 0;
  opacity: 0.5;
  transition: all 0.3s;
}

.stage-desc.active {
  opacity: 1;
  border-left-color: var(--accent-red);
  background: var(--bg-elevated);
}

.stage-desc.passed {
  opacity: 0.7;
  border-left-color: var(--accent-orange);
}

.stage-num {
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

.stage-desc.active .stage-num {
  background: var(--accent-red);
  color: var(--bg);
}

.stage-desc.passed .stage-num {
  background: var(--accent-orange);
  color: var(--bg);
}

.stage-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--text);
  margin: 0 0 4px 0;
}

.stage-content p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-dim);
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
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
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

@media (max-width: 600px) {
  .spiral-container {
    padding: 20px;
  }

  .spiral-container svg {
    max-width: 250px;
  }

  .stage-desc {
    gap: 8px;
    padding: 8px;
  }

  .stage-num {
    min-width: 28px;
    min-height: 28px;
  }

  .click-hint {
    font-size: 0.85rem;
    padding: 8px;
  }
}
</style>