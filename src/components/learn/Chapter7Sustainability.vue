<template>
  <div class="chapter">
    <div class="chapter-header">
      <span class="chapter-number">Chapter 7</span>
      <h2 class="chapter-title">The Sustainability Cycle</h2>
    </div>

    <div class="prose">
      <p>
        Hackerspaces follow a predictable lifecycle. Understanding it helps you recognize
        where your community stands—and <span class="highlight">what's coming next</span>.
      </p>
    </div>

    <div class="sim-container">
      <div class="sim-title">Hackerspace Lifecycle</div>

      <p class="text-sm text-gray-400 mb-4">
        Watch how hackerspaces evolve through phases. Each phase brings unique challenges and opportunities.
      </p>

      <!-- Lifecycle Visualization -->
      <div class="lifecycle-viz">
        <canvas ref="lifecycleCanvas" :width="canvasSize.width" :height="canvasSize.height"></canvas>
      </div>

      <!-- Phase Indicators -->
      <div class="phase-indicators">
        <button
          v-for="(phase, index) in phases"
          :key="index"
          @click="jumpToPhase(index)"
          class="phase-dot"
          :class="{ active: currentPhase === index, visited: index <= maxPhaseReached }"
          :title="phase.name"
        >
          <span class="phase-number">{{ index + 1 }}</span>
        </button>
      </div>

      <!-- Current Phase Description -->
      <div class="phase-card">
        <div class="phase-header">
          <component :is="phases[currentPhase].icon" class="w-6 h-6" :class="phases[currentPhase].colorClass" />
          <h3 class="phase-title">Phase {{ currentPhase + 1 }}: {{ phases[currentPhase].name }}</h3>
        </div>
        <p class="phase-description">{{ phases[currentPhase].description }}</p>

        <div class="phase-metrics">
          <div class="metric">
            <UsersIcon class="w-4 h-4 text-gray-500" />
            <span>{{ phases[currentPhase].members }} members</span>
          </div>
          <div class="metric">
            <BoltIcon class="w-4 h-4 text-gray-500" />
            <span>{{ phases[currentPhase].energy }} energy</span>
          </div>
          <div class="metric">
            <BuildingOfficeIcon class="w-4 h-4 text-gray-500" />
            <span>{{ phases[currentPhase].structure }} structure</span>
          </div>
          <div class="metric">
            <ExclamationTriangleIcon class="w-4 h-4 text-gray-500" />
            <span>{{ phases[currentPhase].risk }} risk</span>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="controls-row">
        <button @click="playLifecycle" class="btn-action" :disabled="isPlaying">
          <PlayIcon v-if="!isPlaying" class="w-4 h-4 inline mr-1" />
          <PauseIcon v-else class="w-4 h-4 inline mr-1" />
          {{ isPlaying ? 'Playing...' : 'Play Cycle' }}
        </button>
        <button @click="pauseLifecycle" class="btn-action">
          <PauseIcon class="w-4 h-4 inline mr-1" />
          Pause
        </button>
        <button @click="resetLifecycle" class="btn-action">
          <ArrowPathIcon class="w-4 h-4 inline mr-1" />
          Reset
        </button>
      </div>

      <!-- Crisis Points -->
      <div class="crisis-points mt-6">
        <h4 class="text-orange-400 font-bold mb-3">Critical Decision Points</h4>
        <div class="timeline">
          <div
            v-for="crisis in crisisPoints"
            :key="crisis.phase"
            class="crisis-marker"
            :style="{left: (crisis.phase / (phases.length - 1)) * 100 + '%'}"
            :class="{ reached: currentPhase >= crisis.phase }"
          >
            <ExclamationTriangleIcon class="w-4 h-4" />
            <div class="crisis-tooltip">
              <strong>{{ crisis.name }}</strong>
              <p>{{ crisis.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Resources Chart -->
      <div class="resources-chart mt-6">
        <h4 class="text-cyan-400 font-bold mb-3">Resource Management Over Time</h4>
        <div class="chart-grid">
          <div v-for="resource in resources" :key="resource.name" class="resource-item">
            <component :is="resource.icon" class="w-5 h-5" :class="resource.colorClass" />
            <div class="resource-name">{{ resource.name }}</div>
            <div class="resource-bar">
              <div
                class="resource-fill"
                :class="resource.colorClass"
                :style="{width: getResourceLevel(resource) + '%'}"
              ></div>
            </div>
            <div class="resource-value">{{ getResourceLevel(resource) }}%</div>
          </div>
        </div>
      </div>

      <div class="insight-box">
        <p>
          <strong>Key Insight:</strong> {{ phases[currentPhase].insight }}
        </p>
      </div>
    </div>

    <div class="prose mt-8">
      <h3 class="text-orange-400 text-xl mb-4">The Burnout Spiral</h3>

      <p>
        The most common killer of hackerspaces isn't money—it's
        <span class="highlight">volunteer burnout</span>. The pattern:
      </p>

      <div class="burnout-steps">
        <div v-for="(step, index) in burnoutSteps" :key="index" class="burnout-step">
          <div class="step-number">{{ index + 1 }}</div>
          <div class="step-content">
            <component :is="step.icon" class="w-5 h-5 flex-shrink-0" :class="step.colorClass" />
            <div>
              <strong>{{ step.title }}</strong>
              <p class="text-xs text-gray-400 mt-1">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="prevention-strategies mt-8">
        <h3 class="text-orange-400 text-xl mb-4">Prevention Strategies</h3>

        <div class="strategy-grid">
          <div class="strategy-card">
            <UserPlusIcon class="w-6 h-6 text-green-400 mb-2" />
            <h4>Succession Planning</h4>
            <p class="text-xs text-gray-400">
              Document everything. Train replacements before they're needed.
              Make transitions gradual, not sudden.
            </p>
          </div>

          <div class="strategy-card">
            <ArrowsRightLeftIcon class="w-6 h-6 text-blue-400 mb-2" />
            <h4>Rotate Responsibilities</h4>
            <p class="text-xs text-gray-400">
              No one person should be irreplaceable. Share critical tasks.
              Create redundancy in knowledge and skills.
            </p>
          </div>

          <div class="strategy-card">
            <HeartIcon class="w-6 h-6 text-purple-400 mb-2" />
            <h4>Celebrate Stepping Back</h4>
            <p class="text-xs text-gray-400">
              Make it okay to take breaks. Thank people when they step down.
              Keep alumni engaged without obligation.
            </p>
          </div>

          <div class="strategy-card">
            <ChartBarIcon class="w-6 h-6 text-yellow-400 mb-2" />
            <h4>Monitor Health Metrics</h4>
            <p class="text-xs text-gray-400">
              Track volunteer hours. Watch for concentration of work.
              Act before burnout happens, not after.
            </p>
          </div>
        </div>
      </div>

      <div class="quote-block mt-8">
        <p>
          "Sustainability isn't about keeping things the same. It's about
          managing change so the community survives transitions."
        </p>
      </div>

      <h3 class="text-orange-400 text-xl mb-4 mt-8">The Phoenix Pattern</h3>

      <p>
        Many successful hackerspaces have "died" and been reborn. This isn't failure—it's
        evolution. Each cycle brings:
      </p>

      <div class="phoenix-benefits">
        <div class="benefit-item">
          <ArrowPathIcon class="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <div>
            <strong>Fresh Energy:</strong> New founders bring new enthusiasm and ideas.
          </div>
        </div>
        <div class="benefit-item">
          <LightBulbIcon class="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <div>
            <strong>Learned Wisdom:</strong> Mistakes of the past inform better decisions.
          </div>
        </div>
        <div class="benefit-item">
          <UserGroupIcon class="w-5 h-5 text-green-400 flex-shrink-0" />
          <div>
            <strong>Community Memory:</strong> Alumni can advise without burning out again.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  PlayIcon,
  PauseIcon,
  ArrowPathIcon,
  UsersIcon,
  BoltIcon,
  BuildingOfficeIcon,
  ExclamationTriangleIcon,
  SparklesIcon,
  FireIcon,
  UserPlusIcon,
  ArrowsRightLeftIcon,
  HeartIcon,
  ChartBarIcon,
  LightBulbIcon,
  UserGroupIcon,
  BanknotesIcon,
  ClockIcon,
  AcademicCapIcon,
  XCircleIcon
} from '@heroicons/vue/24/outline'

interface Phase {
  name: string
  icon: any
  colorClass: string
  members: string
  energy: string
  structure: string
  risk: string
  description: string
  insight: string
}

interface Resource {
  name: string
  icon: any
  colorClass: string
  levels: number[] // Level at each phase
}

const phases: Phase[] = [
  {
    name: 'Founding',
    icon: SparklesIcon,
    colorClass: 'text-cyan-400',
    members: '5-10',
    energy: 'High',
    structure: 'None',
    risk: 'Low',
    description: 'A small group of motivated founders with shared vision. High energy, high trust, informal governance.',
    insight: 'Everything is possible when everyone knows each other. But this intimacy doesn\'t scale.'
  },
  {
    name: 'Growth',
    icon: UserPlusIcon,
    colorClass: 'text-green-400',
    members: '20-40',
    energy: 'High',
    structure: 'Minimal',
    risk: 'Low',
    description: 'Word spreads. New members join. Exciting projects. Founders still carry most load.',
    insight: 'Growth feels like success, but founder burnout is already starting. Delegate now, not later.'
  },
  {
    name: 'Institutionalization',
    icon: BuildingOfficeIcon,
    colorClass: 'text-blue-400',
    members: '50-80',
    energy: 'Medium',
    structure: 'Forming',
    risk: 'Medium',
    description: 'Need for rules emerges. First conflicts. Governance debates begin.',
    insight: 'The transition from "everyone knows the rules" to "rules must be written" is always painful.'
  },
  {
    name: 'Maturity',
    icon: AcademicCapIcon,
    colorClass: 'text-purple-400',
    members: '80-120',
    energy: 'Medium',
    structure: 'Established',
    risk: 'Medium',
    description: 'Stable systems. Regular events. Some founder burnout. New leadership emerges.',
    insight: 'Success can breed complacency. Innovation slows as maintaining the status quo takes energy.'
  },
  {
    name: 'Crisis',
    icon: FireIcon,
    colorClass: 'text-red-400',
    members: '40-60',
    energy: 'Low',
    structure: 'Contested',
    risk: 'High',
    description: 'Major conflict or burnout. Membership drops. Existential questions arise.',
    insight: 'Crisis is inevitable. How you handle it determines whether the space dies or transforms.'
  },
  {
    name: 'Renewal or Death',
    icon: ArrowPathIcon,
    colorClass: 'text-orange-400',
    members: '?',
    energy: 'Variable',
    structure: 'Reformed',
    risk: 'Variable',
    description: 'Either new energy revitalizes the space, or it slowly dies. The cycle may repeat.',
    insight: 'Death isn\'t failure if the community learned and grew. Many spaces are reborn stronger.'
  }
]

const crisisPoints = [
  {
    phase: 2,
    name: 'First Conflict',
    description: 'Informal rules no longer work. Need governance.'
  },
  {
    phase: 4,
    name: 'Founder Burnout',
    description: 'Original energy depleted. Succession needed.'
  },
  {
    phase: 5,
    name: 'Existential Crisis',
    description: 'Fundamental questions about purpose and survival.'
  }
]

const resources: Resource[] = [
  {
    name: 'Money',
    icon: BanknotesIcon,
    colorClass: 'text-green-400',
    levels: [20, 40, 60, 80, 30, 10]
  },
  {
    name: 'Energy',
    icon: BoltIcon,
    colorClass: 'text-yellow-400',
    levels: [100, 90, 60, 50, 20, 30]
  },
  {
    name: 'Trust',
    icon: HeartIcon,
    colorClass: 'text-purple-400',
    levels: [100, 80, 60, 70, 30, 40]
  },
  {
    name: 'Time',
    icon: ClockIcon,
    colorClass: 'text-blue-400',
    levels: [80, 60, 40, 30, 20, 50]
  }
]

const burnoutSteps = [
  {
    title: 'Small group does most work',
    description: 'A few dedicated volunteers carry the space',
    icon: UserGroupIcon,
    colorClass: 'text-yellow-400'
  },
  {
    title: 'They get tired but feel obligated',
    description: 'Guilt and responsibility keep them going',
    icon: ClockIcon,
    colorClass: 'text-orange-400'
  },
  {
    title: 'Quality drops, resentment builds',
    description: 'Exhaustion leads to mistakes and frustration',
    icon: ExclamationTriangleIcon,
    colorClass: 'text-orange-500'
  },
  {
    title: 'They leave suddenly or explode',
    description: 'Breaking point reached, often dramatically',
    icon: FireIcon,
    colorClass: 'text-red-400'
  },
  {
    title: 'Critical knowledge leaves with them',
    description: 'Undocumented processes and relationships lost',
    icon: XCircleIcon,
    colorClass: 'text-red-500'
  },
  {
    title: 'Space struggles or dies',
    description: 'Without key people, sustainability fails',
    icon: ExclamationTriangleIcon,
    colorClass: 'text-gray-500'
  }
]

const lifecycleCanvas = ref<HTMLCanvasElement>()
const canvasSize = ref({ width: 600, height: 250 })
const currentPhase = ref(0)
const maxPhaseReached = ref(0)
const isPlaying = ref(false)
let playInterval: NodeJS.Timeout
let animationId: number

const getResourceLevel = (resource: Resource) => {
  return resource.levels[currentPhase.value] || 0
}

const jumpToPhase = (phase: number) => {
  currentPhase.value = phase
  maxPhaseReached.value = Math.max(maxPhaseReached.value, phase)
}

const playLifecycle = () => {
  if (isPlaying.value) return

  isPlaying.value = true
  playInterval = setInterval(() => {
    currentPhase.value = (currentPhase.value + 1) % phases.length
    maxPhaseReached.value = Math.max(maxPhaseReached.value, currentPhase.value)

    if (currentPhase.value === phases.length - 1) {
      pauseLifecycle()
    }
  }, 2000)
}

const pauseLifecycle = () => {
  isPlaying.value = false
  if (playInterval) {
    clearInterval(playInterval)
  }
}

const resetLifecycle = () => {
  pauseLifecycle()
  currentPhase.value = 0
  maxPhaseReached.value = 0
}

const drawLifecycle = () => {
  const canvas = lifecycleCanvas.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Clear
  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Draw lifecycle curve
  const points = [
    { x: 50, y: 180 },   // Founding
    { x: 150, y: 100 },  // Growth
    { x: 250, y: 60 },   // Institutionalization
    { x: 350, y: 80 },   // Maturity
    { x: 450, y: 160 },  // Crisis
    { x: 550, y: 140 }   // Renewal/Death
  ]

  // Draw curve
  ctx.beginPath()
  ctx.moveTo(points[0].x, points[0].y)

  for (let i = 1; i < points.length; i++) {
    const cp1x = points[i - 1].x + (points[i].x - points[i - 1].x) / 2
    const cp1y = points[i - 1].y
    const cp2x = points[i - 1].x + (points[i].x - points[i - 1].x) / 2
    const cp2y = points[i].y

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, points[i].x, points[i].y)
  }

  // Gradient stroke
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0)
  gradient.addColorStop(0, '#06b6d4')
  gradient.addColorStop(0.3, '#10b981')
  gradient.addColorStop(0.5, '#3b82f6')
  gradient.addColorStop(0.7, '#8b5cf6')
  gradient.addColorStop(0.85, '#ef4444')
  gradient.addColorStop(1, '#f97316')

  ctx.strokeStyle = gradient
  ctx.lineWidth = 3
  ctx.stroke()

  // Draw phase points
  points.forEach((point, i) => {
    // Outer circle
    ctx.beginPath()
    ctx.arc(point.x, point.y, 10, 0, Math.PI * 2)
    ctx.fillStyle = i === currentPhase.value ? '#fb923c' : i <= maxPhaseReached.value ? '#475569' : '#1e293b'
    ctx.fill()

    if (i === currentPhase.value) {
      ctx.strokeStyle = '#fb923c'
      ctx.lineWidth = 2
      ctx.stroke()

      // Pulsing effect for current phase
      const pulse = Math.sin(Date.now() * 0.003) * 0.3 + 0.7
      ctx.beginPath()
      ctx.arc(point.x, point.y, 15 * pulse, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(251, 146, 60, ${1 - pulse})`
      ctx.stroke()
    }

    // Inner dot
    ctx.beginPath()
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2)
    ctx.fillStyle = i === currentPhase.value ? '#0a0a0a' : '#0a0a0a'
    ctx.fill()
  })

  // Draw grid lines
  ctx.strokeStyle = '#1e293b'
  ctx.lineWidth = 1
  ctx.setLineDash([5, 5])

  for (let y = 40; y < canvas.height - 20; y += 40) {
    ctx.beginPath()
    ctx.moveTo(20, y)
    ctx.lineTo(canvas.width - 20, y)
    ctx.stroke()
  }

  ctx.setLineDash([])

  animationId = requestAnimationFrame(drawLifecycle)
}

const updateCanvasSize = () => {
  const container = lifecycleCanvas.value?.parentElement
  if (container) {
    const rect = container.getBoundingClientRect()
    canvasSize.value = {
      width: Math.min(680, rect.width - 20),
      height: 250
    }
  }
}

onMounted(() => {
  updateCanvasSize()
  window.addEventListener('resize', updateCanvasSize)
  drawLifecycle()
})

onUnmounted(() => {
  window.removeEventListener('resize', updateCanvasSize)
  if (animationId) cancelAnimationFrame(animationId)
  if (playInterval) clearInterval(playInterval)
})
</script>

<style scoped>
.lifecycle-viz {
  @apply bg-dark-900 rounded-lg p-2 mb-4 flex items-center justify-center;
}

.phase-indicators {
  @apply flex justify-between items-center mb-4 px-4;
}

.phase-dot {
  @apply w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center;
  @apply cursor-pointer transition-all duration-300 hover:scale-110;
}

.phase-dot.active {
  @apply bg-orange-500 ring-2 ring-orange-400;
}

.phase-dot.visited {
  @apply bg-dark-600;
}

.phase-number {
  @apply text-xs font-bold;
}

.phase-card {
  @apply bg-dark-700 p-4 rounded-lg mb-4;
}

.phase-header {
  @apply flex items-center gap-3 mb-3;
}

.phase-title {
  @apply text-lg font-bold;
}

.phase-description {
  @apply text-sm text-gray-300 mb-3;
}

.phase-metrics {
  @apply grid grid-cols-2 md:grid-cols-4 gap-2;
}

.metric {
  @apply flex items-center gap-2 text-xs bg-dark-900 p-2 rounded;
}

.controls-row {
  @apply flex gap-2 mb-4;
}

.btn-action {
  @apply flex-1 px-3 py-2 bg-dark-700 rounded text-xs sm:text-sm;
  @apply hover:bg-dark-600 transition-colors disabled:opacity-50;
  @apply flex items-center justify-center;
}

.crisis-points {
  @apply bg-dark-900 p-4 rounded-lg;
}

.timeline {
  @apply relative h-12 bg-dark-700 rounded-full mt-3;
}

.crisis-marker {
  @apply absolute top-1/2 -translate-y-1/2 -translate-x-1/2;
  @apply w-8 h-8 bg-red-900 rounded-full flex items-center justify-center;
  @apply cursor-pointer transition-all duration-300;
}

.crisis-marker.reached {
  @apply bg-red-600;
}

.crisis-marker:hover .crisis-tooltip {
  @apply opacity-100 visible;
}

.crisis-tooltip {
  @apply absolute bottom-full mb-2 left-1/2 -translate-x-1/2;
  @apply bg-dark-900 p-3 rounded-lg min-w-[200px] text-xs;
  @apply opacity-0 invisible transition-all duration-300;
}

.crisis-tooltip strong {
  @apply text-orange-400;
}

.resources-chart {
  @apply bg-dark-900 p-4 rounded-lg;
}

.chart-grid {
  @apply space-y-3;
}

.resource-item {
  @apply grid grid-cols-[auto_100px_1fr_50px] gap-2 items-center;
}

.resource-name {
  @apply text-xs font-medium;
}

.resource-bar {
  @apply h-4 bg-dark-700 rounded-full overflow-hidden;
}

.resource-fill {
  @apply h-full transition-all duration-500;
}

.resource-value {
  @apply text-xs text-right font-mono;
}

.burnout-steps {
  @apply space-y-3 my-6;
}

.burnout-step {
  @apply flex gap-3;
}

.step-number {
  @apply w-8 h-8 rounded-full bg-dark-700 flex items-center justify-center;
  @apply text-xs font-bold flex-shrink-0;
}

.step-content {
  @apply flex gap-3 items-start flex-1 bg-dark-700 p-3 rounded-lg;
}

.prevention-strategies {
  @apply mt-8;
}

.strategy-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4;
}

.strategy-card {
  @apply bg-dark-700 p-4 rounded-lg;
}

.strategy-card h4 {
  @apply font-bold text-sm mb-2;
}

.phoenix-benefits {
  @apply space-y-3 mt-4;
}

.benefit-item {
  @apply flex gap-3 items-start bg-dark-700 p-3 rounded;
}

.benefit-item strong {
  @apply text-sm text-gray-200;
}
</style>