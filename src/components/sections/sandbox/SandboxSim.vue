<template>
  <div class="sandbox-sim">
    <!-- Intro Explainer -->
    <div class="explainer">
      <h3>Build Your Space</h3>
      <p>
        Now it's your turn. Configure your ideal hackerspace and watch it evolve over time.
        Can you create a sustainable community that survives the inevitable challenges?
      </p>
    </div>

    <!-- Main Simulation -->
    <div class="sim-box">
      <div class="sim-label">
        <Icon name="settings-2" :size="16" />
        Full Simulation
      </div>

      <!-- Configuration Panel -->
      <div class="config-panel">
        <!-- Governance Model -->
        <div class="config-item">
          <label>Governance Model</label>
          <select v-model="config.governance" class="config-select" :disabled="isRunning">
            <option value="consensus">Consensus</option>
            <option value="board">Board + Do-ocracy</option>
            <option value="doocracy">Pure Do-ocracy</option>
            <option value="bdfl">BDFL</option>
          </select>
        </div>

        <!-- Sliders -->
        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="users" :size="14" />
              Starting Members
            </span>
            <span class="slider-value">{{ config.startingMembers }}</span>
          </div>
          <input type="range" v-model.number="config.startingMembers"
            min="5" max="50" :disabled="isRunning" />
        </div>

        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="wrench" :size="14" />
              Builder Ratio
            </span>
            <span class="slider-value">{{ config.builderRatio }}%</span>
          </div>
          <input type="range" v-model.number="config.builderRatio"
            min="10" max="60" :disabled="isRunning" />
        </div>

        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="book" :size="14" />
              Code of Conduct Strength
            </span>
            <span class="slider-value">{{ config.cocStrength }}%</span>
          </div>
          <input type="range" v-model.number="config.cocStrength"
            min="0" max="100" :disabled="isRunning" />
        </div>

        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="flame" :size="14" />
              Drama Likelihood
            </span>
            <span class="slider-value">{{ config.dramaLikelihood }}%</span>
          </div>
          <input type="range" v-model.number="config.dramaLikelihood"
            min="0" max="50" :disabled="isRunning" />
        </div>
      </div>

      <!-- Status Banner -->
      <div class="status-banner" :class="statusClass">
        <Icon :name="statusIcon" :size="16" />
        {{ statusMessage }}
      </div>

      <!-- Controls -->
      <div class="controls">
        <button class="btn primary" @click="start" :disabled="isRunning">
          <Icon name="play" :size="16" />
          Run Simulation
        </button>
        <button class="btn" @click="pause" :disabled="!isRunning">
          <Icon name="pause" :size="16" />
          Pause
        </button>
        <button class="btn secondary" @click="reset">
          <Icon name="rotate-ccw" :size="16" />
          Reset
        </button>
      </div>

      <!-- Stats Display -->
      <div class="stats">
        <div class="stat">
          <div class="stat-value">{{ Math.floor(state.year) }}</div>
          <div class="stat-label">Year</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ state.members }}</div>
          <div class="stat-label">Members</div>
        </div>
        <div class="stat">
          <div class="stat-value" :class="getTrustClass">{{ state.trust }}%</div>
          <div class="stat-label">Trust</div>
        </div>
        <div class="stat">
          <div class="stat-value" :class="getOutputClass">{{ state.output }}%</div>
          <div class="stat-label">Output</div>
        </div>
      </div>

      <!-- Visual Graph -->
      <div class="graph-container">
        <canvas ref="graphCanvas" class="graph-canvas"></canvas>
        <div class="graph-legend">
          <div class="legend-item">
            <span class="legend-color" style="background: var(--accent-cyan)"></span>
            Members
          </div>
          <div class="legend-item">
            <span class="legend-color" style="background: var(--accent)"></span>
            Trust
          </div>
          <div class="legend-item">
            <span class="legend-color" style="background: var(--accent-yellow)"></span>
            Output
          </div>
        </div>
      </div>

      <!-- Event Log -->
      <div class="event-log">
        <h4>Event Log</h4>
        <div class="log-entries">
          <div v-for="(event, i) in events" :key="i"
            class="log-entry" :class="`log-${event.type}`">
            <span class="log-year">Year {{ event.year }}:</span>
            {{ event.message }}
          </div>
        </div>
      </div>
    </div>

    <!-- Analysis -->
    <div v-if="state.year >= 5 && !isRunning" class="analysis">
      <h4>Space Analysis</h4>
      <div class="analysis-content">
        <p v-if="state.members === 0">
          <strong>Your space has failed.</strong> {{ failureReason }}
        </p>
        <p v-else-if="state.year >= 10">
          <strong>Congratulations!</strong> Your space survived {{ Math.floor(state.year) }} years.
          {{ successAnalysis }}
        </p>
        <p v-else>
          Your space is {{ spaceHealth }} after {{ Math.floor(state.year) }} years.
          {{ midGameAnalysis }}
        </p>

        <div class="recommendations">
          <h5>Recommendations:</h5>
          <ul>
            <li v-for="rec in recommendations" :key="rec">{{ rec }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface SimState {
  year: number
  members: number
  trust: number
  output: number
}

interface SimEvent {
  year: number
  message: string
  type: 'good' | 'neutral' | 'bad'
}

const config = ref({
  governance: 'board',
  startingMembers: 15,
  builderRatio: 30,
  cocStrength: 50,
  dramaLikelihood: 20
})

const state = ref<SimState>({
  year: 0,
  members: 15,
  trust: 75,
  output: 60
})

const isRunning = ref(false)
const events = ref<SimEvent[]>([])
const graphCanvas = ref<HTMLCanvasElement | null>(null)
const history = ref<SimState[]>([])

let simInterval: NodeJS.Timeout | null = null

// Status display
const statusClass = computed(() => {
  if (!isRunning.value) return ''
  if (state.value.trust < 30 || state.value.members < 5) return 'status-danger'
  if (state.value.trust < 50 || state.value.output < 40) return 'status-warning'
  return 'status-good'
})

const statusIcon = computed(() => {
  if (!isRunning.value) return 'settings'
  if (state.value.trust < 30) return 'alert-octagon'
  if (state.value.trust < 50) return 'alert-circle'
  return 'check-circle'
})

const statusMessage = computed(() => {
  if (!isRunning.value) return 'Configure and hit Run'
  if (state.value.members === 0) return 'Space has failed!'
  if (state.value.trust < 30) return 'Crisis! Trust collapsing'
  if (state.value.trust < 50) return 'Warning: Low trust levels'
  if (state.value.output < 30) return 'Warning: Productivity crisis'
  if (state.value.year < 1) return 'Honeymoon phase'
  if (state.value.year < 3) return 'Growing steadily'
  if (state.value.year < 5) return 'Establishing structure'
  if (state.value.year < 8) return 'Mature operations'
  return 'Long-term sustainability achieved!'
})

// Class helpers
const getTrustClass = computed(() =>
  state.value.trust > 60 ? 'high' : state.value.trust > 40 ? 'medium' : 'low'
)

const getOutputClass = computed(() =>
  state.value.output > 60 ? 'high' : state.value.output > 40 ? 'medium' : 'low'
)

// Analysis
const spaceHealth = computed(() => {
  const avgMetric = (state.value.trust + state.value.output) / 2
  if (avgMetric > 70) return 'thriving'
  if (avgMetric > 50) return 'stable'
  if (avgMetric > 30) return 'struggling'
  return 'in crisis'
})

const failureReason = computed(() => {
  if (state.value.trust < 20) return 'Trust completely eroded due to unresolved conflicts.'
  if (state.value.output < 20) return 'No productive members remained to maintain operations.'
  if (config.value.dramaLikelihood > 40) return 'Too much drama overwhelmed the community.'
  return 'Membership declined below sustainable levels.'
})

const successAnalysis = computed(() => {
  if (state.value.trust > 70 && state.value.output > 70) {
    return 'You built a highly successful community with strong trust and productivity!'
  }
  if (config.value.governance === 'consensus') {
    return 'Despite the challenges of consensus, your patient approach paid off.'
  }
  if (config.value.builderRatio > 40) {
    return 'Your focus on builders created a productive, sustainable space.'
  }
  return 'Through careful management, you navigated the challenges of community building.'
})

const midGameAnalysis = computed(() => {
  if (state.value.trust < 50) {
    return 'Trust issues are emerging. Consider strengthening your code of conduct.'
  }
  if (state.value.output < 50) {
    return 'Productivity is declining. You may need more builders.'
  }
  if (state.value.members > config.value.startingMembers * 3) {
    return 'Rapid growth is straining your governance model.'
  }
  return 'Continue balancing member needs with organizational sustainability.'
})

const recommendations = computed(() => {
  const recs = []

  if (state.value.trust < 50) {
    recs.push('Increase code of conduct enforcement')
    recs.push('Address conflicts before they escalate')
  }

  if (state.value.output < 50) {
    recs.push('Recruit more builders, fewer talkers')
    recs.push('Implement task tracking systems')
  }

  if (config.value.dramaLikelihood > 30) {
    recs.push('Lower drama tolerance might improve stability')
  }

  if (config.value.governance === 'consensus' && state.value.members > 30) {
    recs.push('Consensus struggles at this scale - consider hybrid governance')
  }

  if (recs.length === 0) {
    recs.push('Maintain current successful strategies')
    recs.push('Document your processes for future leaders')
  }

  return recs
})

function start() {
  if (isRunning.value) return

  // Initialize state
  state.value = {
    year: 0,
    members: config.value.startingMembers,
    trust: 75,
    output: 60
  }

  events.value = []
  history.value = []
  isRunning.value = true

  addEvent(0, 'Space founded!', 'good')

  // Start simulation tick
  simInterval = setInterval(tick, 500)
}

function pause() {
  isRunning.value = false
  if (simInterval) {
    clearInterval(simInterval)
    simInterval = null
  }
}

function reset() {
  pause()
  state.value = {
    year: 0,
    members: config.value.startingMembers,
    trust: 75,
    output: 60
  }
  events.value = []
  history.value = []
  drawGraph()
}

function tick() {
  state.value.year += 0.25

  const gov = config.value.governance
  const builderRatio = config.value.builderRatio / 100
  const cocStrength = config.value.cocStrength / 100
  const dramaChance = config.value.dramaLikelihood / 100

  // Member growth/decline
  if (state.value.trust > 60 && state.value.output > 50) {
    // Growth phase
    if (Math.random() < 0.3) {
      const growth = Math.floor(Math.random() * 3) + 1
      state.value.members += growth
      if (state.value.year % 1 < 0.25) {
        addEvent(state.value.year, `${growth} new members joined`, 'good')
      }
    }
  } else if (state.value.trust < 40) {
    // Decline phase
    if (Math.random() < 0.4) {
      const loss = Math.floor(Math.random() * 3) + 1
      state.value.members = Math.max(0, state.value.members - loss)
      if (state.value.year % 1 < 0.25) {
        addEvent(state.value.year, `${loss} members left`, 'bad')
      }
    }
  }

  // Output changes based on builder ratio
  const outputDelta = (builderRatio - 0.25) * 3 + (Math.random() - 0.5) * 5
  state.value.output = Math.max(0, Math.min(100, state.value.output + outputDelta))

  // Trust changes based on governance and CoC
  let trustDelta = 0

  // Governance effects
  if (gov === 'consensus') {
    trustDelta += state.value.members > 20 ? -1 : 0.5
  } else if (gov === 'board') {
    trustDelta += 0.2
  } else if (gov === 'doocracy') {
    trustDelta += builderRatio > 0.3 ? 0.3 : -0.5
  } else if (gov === 'bdfl') {
    trustDelta += state.value.year < 3 ? 0.5 : -0.3
  }

  // CoC effects
  trustDelta += cocStrength * 0.5

  // Random events
  if (Math.random() < dramaChance && state.value.year % 1 < 0.25) {
    const dramaMagnitude = 10 + Math.random() * 20
    state.value.trust = Math.max(0, state.value.trust - dramaMagnitude)
    addEvent(state.value.year, 'Major conflict erupted!', 'bad')
  }

  if (Math.random() < 0.1 && state.value.year % 1 < 0.25) {
    // Positive event
    if (Math.random() < 0.5) {
      state.value.output += 10
      addEvent(state.value.year, 'Successful project completed!', 'good')
    } else {
      state.value.trust += 10
      addEvent(state.value.year, 'Community event strengthened bonds', 'good')
    }
  }

  // Apply trust changes
  state.value.trust = Math.max(0, Math.min(100, state.value.trust + trustDelta))

  // Natural lifecycle effects
  if (state.value.year > 2 && state.value.year < 3) {
    // Structure phase challenges
    state.value.trust -= 0.5
  } else if (state.value.year > 4 && state.value.year < 6) {
    // Crisis phase
    state.value.trust -= 1
    state.value.output -= 0.5
  }

  // Record history for graph
  history.value.push({ ...state.value })
  if (history.value.length > 100) {
    history.value.shift()
  }

  // Draw graph
  drawGraph()

  // Check for failure
  if (state.value.members === 0 || (state.value.trust === 0 && state.value.output === 0)) {
    addEvent(state.value.year, 'The hackerspace has closed', 'bad')
    pause()
  }

  // Auto-stop at 10 years
  if (state.value.year >= 10) {
    addEvent(state.value.year, 'Simulation complete!', 'good')
    pause()
  }
}

function addEvent(year: number, message: string, type: 'good' | 'neutral' | 'bad') {
  events.value.unshift({
    year: Math.floor(year),
    message,
    type
  })

  // Keep only recent events
  if (events.value.length > 10) {
    events.value.pop()
  }
}

function drawGraph() {
  if (!graphCanvas.value) return

  const canvas = graphCanvas.value
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Set canvas size
  canvas.width = canvas.offsetWidth
  canvas.height = 200

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  if (history.value.length < 2) return

  // Draw grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
  ctx.lineWidth = 1
  for (let y = 0; y <= 200; y += 40) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(canvas.width, y)
    ctx.stroke()
  }

  // Scale data
  const xScale = canvas.width / Math.max(100, history.value.length)
  const yScale = 200 / 100

  // Draw lines for each metric
  const metrics = [
    { key: 'members', color: 'var(--accent-cyan)', scale: 100 },
    { key: 'trust', color: 'var(--accent)', scale: 1 },
    { key: 'output', color: 'var(--accent-yellow)', scale: 1 }
  ]

  metrics.forEach(metric => {
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue(metric.color)
    ctx.lineWidth = 2
    ctx.beginPath()

    history.value.forEach((point, i) => {
      const x = i * xScale
      const value = point[metric.key as keyof SimState] as number
      const y = 200 - (value / metric.scale * yScale)

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.stroke()
  })
}

onMounted(() => {
  drawGraph()
})

onUnmounted(() => {
  pause()
})
</script>

<style scoped>
.sandbox-sim {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Configuration Panel */
.config-panel {
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
}

.config-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.config-item label {
  font-size: 0.9rem;
  color: var(--text-dim);
  font-family: 'Space Mono', monospace;
}

.config-select {
  padding: 0.5rem;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text);
  font-family: 'Space Mono', monospace;
  cursor: pointer;
}

.config-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.slider-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.slider-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
}

.label-text {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-dim);
}

.slider-value {
  font-family: 'Space Mono', monospace;
  color: var(--accent);
  min-width: 3rem;
  text-align: right;
}

input[type="range"] {
  width: 100%;
  height: 4px;
  background: var(--border);
  border-radius: 2px;
  outline: none;
  -webkit-appearance: none;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  background: var(--accent);
  border-radius: 50%;
  cursor: pointer;
}

input[type="range"]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

input[type="range"]:disabled::-webkit-slider-thumb {
  cursor: not-allowed;
}

/* Status Banner */
.status-banner {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 4px;
  font-family: 'Space Mono', monospace;
  transition: all 0.3s;
}

.status-banner.status-good {
  border-color: var(--accent);
  color: var(--accent);
}

.status-banner.status-warning {
  border-color: var(--accent-yellow);
  color: var(--accent-yellow);
}

.status-banner.status-danger {
  border-color: var(--accent-red);
  color: var(--accent-red);
  animation: pulse 1s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* Graph */
.graph-container {
  margin: 1.5rem 0;
  padding: 1rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
}

.graph-canvas {
  width: 100%;
  height: 200px;
  background: var(--bg);
  border-radius: 4px;
}

.graph-legend {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 1rem;
  font-size: 0.85rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

/* Event Log */
.event-log {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
}

.event-log h4 {
  margin: 0 0 1rem 0;
  font-size: 1rem;
  color: var(--text-dim);
}

.log-entries {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
}

.log-entry {
  padding: 0.5rem;
  background: var(--bg);
  border-left: 3px solid var(--border);
  border-radius: 2px;
  font-size: 0.85rem;
  font-family: 'Space Mono', monospace;
}

.log-entry.log-good {
  border-left-color: var(--accent);
  color: var(--accent);
}

.log-entry.log-bad {
  border-left-color: var(--accent-red);
  color: var(--accent-red);
}

.log-entry.log-neutral {
  border-left-color: var(--accent-cyan);
}

.log-year {
  font-weight: 600;
  margin-right: 0.5rem;
}

/* Analysis */
.analysis {
  margin-top: 2rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, var(--bg-card), transparent);
  border: 1px solid var(--accent);
  border-radius: 8px;
}

.analysis h4 {
  margin: 0 0 1rem 0;
  color: var(--accent);
}

.analysis-content {
  color: var(--text-secondary);
}

.analysis-content strong {
  color: var(--accent);
}

.recommendations {
  margin-top: 1.5rem;
  padding: 1rem;
  background: var(--bg);
  border-radius: 4px;
}

.recommendations h5 {
  margin: 0 0 0.75rem 0;
  color: var(--text-dim);
  font-size: 0.95rem;
}

.recommendations ul {
  margin: 0;
  padding-left: 1.5rem;
}

.recommendations li {
  margin: 0.5rem 0;
  color: var(--text-secondary);
}

/* Mobile */
@media (max-width: 768px) {
  .graph-legend {
    flex-wrap: wrap;
    gap: 1rem;
  }
}
</style>