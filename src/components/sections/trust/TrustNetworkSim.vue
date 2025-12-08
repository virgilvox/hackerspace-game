<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 4B</span>
        </div>
        <h2 class="chapter-title">Trust Network</h2>
      </div>

      <div class="sim-box">
        <div class="sim-label">
          <Icon name="network" :size="18" />
          <span>SIMULATION: TRUST DYNAMICS</span>
        </div>

        <div class="explain">
          <div class="explain-title">
            <Icon name="info" :size="18" />
            <span>How to read this</span>
          </div>
          <div>
            Circles = members · Lines = trust · <strong>Thicker = more trust</strong><br>
            <span style="color: var(--accent)">Green</span> = healthy ·
            <span style="color: var(--accent-yellow)">Yellow</span> = shaky ·
            <span style="color: var(--accent-red)">Red</span> = broken
          </div>
        </div>

        <div class="canvas-area" ref="canvasContainer">
          <canvas ref="trustCanvas" @click="handleCanvasClick"></canvas>
          <div class="flash-overlay" :class="{ show: flashMessage.show }">
            <Icon :name="flashMessage.icon" :size="32" />
            <div v-html="flashMessage.text"></div>
          </div>
        </div>

        <div class="controls">
          <button class="btn" @click="trustEvent('good')">
            <Icon name="handshake" :size="18" />
            Help
          </button>
          <button class="btn" @click="trustEvent('bad')">
            <Icon name="frown" :size="18" />
            Letdown
          </button>
          <button class="btn" @click="trustEvent('betray')">
            <Icon name="zap" :size="18" />
            Betrayal
          </button>
          <button class="btn" @click="resetTrust">
            <Icon name="rotate-ccw" :size="18" />
            Reset
          </button>
        </div>

        <div class="stats">
          <div class="stat">
            <div class="stat-value">{{ stats.avgTrust }}%</div>
            <div class="stat-label">Avg Trust</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.division }}</div>
            <div class="stat-label">Division</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.events }}</div>
            <div class="stat-label">Events</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.health }}</div>
            <div class="stat-label">Health</div>
          </div>
        </div>

        <div class="log">
          <div
            v-for="(entry, i) in logEntries"
            :key="i"
            class="log-entry"
            :class="entry.type"
          >
            {{ entry.text }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface TrustNode {
  x: number
  y: number
  vx: number
  vy: number
  type: string
  trust: Record<number, number>
  highlighted: boolean
}

const trustCanvas = ref<HTMLCanvasElement>()
const canvasContainer = ref<HTMLElement>()
let animationFrame: number | null = null
let ctx: CanvasRenderingContext2D | null = null

const trustNodes = ref<TrustNode[]>([])
const eventCount = ref(0)
const highlighted = ref<number[]>([])

const flashMessage = reactive({
  show: false,
  icon: 'handshake',
  text: ''
})

const logEntries = ref<Array<{ text: string, type: string }>>([
  { text: 'Tap buttons to simulate trust events...', type: 'neutral' }
])

const stats = ref({
  avgTrust: 70,
  division: 'Low',
  events: 0,
  health: 'Good'
})

const initTrust = () => {
  if (!trustCanvas.value || !canvasContainer.value) return

  const rect = canvasContainer.value.getBoundingClientRect()
  trustCanvas.value.width = rect.width
  trustCanvas.value.height = rect.height
  ctx = trustCanvas.value.getContext('2d')

  const nodeTypes = ['wrench', 'wrench', 'message-circle', 'eye', 'sprout', 'star', 'flame']
  const cx = trustCanvas.value.width / 2
  const cy = trustCanvas.value.height / 2
  const radius = Math.min(cx, cy) - 40

  trustNodes.value = nodeTypes.map((type, i) => {
    const angle = (i / nodeTypes.length) * Math.PI * 2 - Math.PI / 2
    const node: TrustNode = {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
      vx: 0,
      vy: 0,
      type,
      trust: {},
      highlighted: false
    }

    // Initialize trust values with other nodes
    for (let j = 0; j < nodeTypes.length; j++) {
      if (i !== j) {
        node.trust[j] = 65 + Math.random() * 15
      }
    }

    return node
  })

  eventCount.value = 0
  updateStats()
}

const drawTrust = () => {
  if (!ctx || !trustCanvas.value) return

  ctx.fillStyle = '#0d0d0d'
  ctx.fillRect(0, 0, trustCanvas.value.width, trustCanvas.value.height)

  // Draw trust lines
  for (let i = 0; i < trustNodes.value.length; i++) {
    for (let j = i + 1; j < trustNodes.value.length; j++) {
      const node1 = trustNodes.value[i]
      const node2 = trustNodes.value[j]
      const trust = (node1.trust[j] + node2.trust[i]) / 2

      if (trust > 15) {
        ctx.beginPath()
        ctx.moveTo(node1.x, node1.y)
        ctx.lineTo(node2.x, node2.y)

        // Color based on trust level
        if (trust > 60) ctx.strokeStyle = '#00d4aa'
        else if (trust > 40) ctx.strokeStyle = '#ffd166'
        else ctx.strokeStyle = '#ef476f'

        ctx.lineWidth = Math.max(1, trust / 18)
        ctx.globalAlpha = Math.max(0.25, trust / 100)
        ctx.stroke()
      }
    }
  }

  ctx.globalAlpha = 1

  // Draw nodes
  trustNodes.value.forEach((node, idx) => {
    const isHighlighted = highlighted.value.includes(idx)

    // Highlight effect
    if (isHighlighted) {
      ctx.beginPath()
      ctx.arc(node.x, node.y, 30, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(255, 107, 53, 0.25)'
      ctx.fill()
    }

    // Node circle
    ctx.beginPath()
    ctx.arc(node.x, node.y, 22, 0, Math.PI * 2)
    ctx.fillStyle = isHighlighted ? '#ff6b35' : '#1a1a1a'
    ctx.fill()
    ctx.strokeStyle = isHighlighted ? '#ff6b35' : '#00d4aa'
    ctx.lineWidth = isHighlighted ? 3 : 2
    ctx.stroke()

    // Add slight movement for visual interest
    if (!isHighlighted) {
      node.x += Math.sin(Date.now() * 0.001 + idx) * 0.1
      node.y += Math.cos(Date.now() * 0.001 + idx) * 0.1
    }
  })
}

const animate = () => {
  drawTrust()
  animationFrame = requestAnimationFrame(animate)
}

const updateStats = () => {
  let totalTrust = 0
  let connections = 0

  for (let i = 0; i < trustNodes.value.length; i++) {
    for (let j = i + 1; j < trustNodes.value.length; j++) {
      const trust = (trustNodes.value[i].trust[j] + trustNodes.value[j].trust[i]) / 2
      totalTrust += trust
      connections++
    }
  }

  const avgTrust = Math.round(totalTrust / connections)

  // Calculate variance
  let variance = 0
  for (let i = 0; i < trustNodes.value.length; i++) {
    for (let j = i + 1; j < trustNodes.value.length; j++) {
      const trust = (trustNodes.value[i].trust[j] + trustNodes.value[j].trust[i]) / 2
      variance += Math.pow(trust - avgTrust, 2)
    }
  }
  variance = Math.sqrt(variance / connections)

  stats.value = {
    avgTrust,
    division: variance < 20 ? 'Low' : variance < 35 ? 'Medium' : 'High',
    events: eventCount.value,
    health: avgTrust > 60 ? 'Good' : avgTrust > 40 ? 'Fair' : 'Poor'
  }
}

const showFlash = (icon: string, text: string) => {
  flashMessage.icon = icon
  flashMessage.text = text
  flashMessage.show = true
  setTimeout(() => {
    flashMessage.show = false
  }, 2000)
}

const addLog = (text: string, type: string) => {
  logEntries.value.unshift({ text, type })
  if (logEntries.value.length > 8) {
    logEntries.value.pop()
  }
}

const trustEvent = (type: string) => {
  const i = Math.floor(Math.random() * trustNodes.value.length)
  let j = Math.floor(Math.random() * trustNodes.value.length)
  while (j === i) j = Math.floor(Math.random() * trustNodes.value.length)

  highlighted.value = [i, j]
  eventCount.value++

  if (type === 'good') {
    const gain = 8 + Math.floor(Math.random() * 7)
    trustNodes.value[i].trust[j] = Math.min(100, trustNodes.value[i].trust[j] + gain)
    trustNodes.value[j].trust[i] = Math.min(100, trustNodes.value[j].trust[i] + gain * 0.6)

    showFlash('handshake', `Member helped another<br><strong>Trust +${gain}</strong>`)
    addLog(`Help given → Trust +${gain}`, 'good')
  } else if (type === 'bad') {
    const loss = 10 + Math.floor(Math.random() * 8)
    trustNodes.value[i].trust[j] = Math.max(0, trustNodes.value[i].trust[j] - loss)

    showFlash('frown', `Commitment broken<br><strong>Trust −${loss}</strong>`)
    addLog(`Letdown → Trust −${loss}`, 'warn')
  } else if (type === 'betray') {
    const loss = 35 + Math.floor(Math.random() * 15)
    trustNodes.value[i].trust[j] = Math.max(0, trustNodes.value[i].trust[j] - loss)
    trustNodes.value[j].trust[i] = Math.max(0, trustNodes.value[j].trust[i] - loss - 10)

    // Ripple effect
    trustNodes.value.forEach((node, k) => {
      if (k !== i && k !== j) {
        node.trust[i] = Math.max(0, node.trust[i] - 12)
        highlighted.value.push(k)
      }
    })

    showFlash('zap', `<strong>BETRAYAL</strong><br>Everyone saw. Ripple effect.`)
    addLog(`BETRAYAL! Ripple effect across network.`, 'bad')
  }

  setTimeout(() => {
    highlighted.value = []
  }, 1500)

  updateStats()
}

const resetTrust = () => {
  initTrust()
  addLog('Trust network reset.', 'neutral')
}

const handleCanvasClick = (e: MouseEvent) => {
  // Optional: Click nodes to see their individual trust levels
}

onMounted(() => {
  initTrust()
  animate()
})

onUnmounted(() => {
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
})
</script>

<style scoped>
.section {
  min-height: 100vh;
  min-height: 100dvh;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  padding: 20px;
  position: relative;
}

.section-inner {
  max-width: 700px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.chapter-header {
  margin-bottom: 20px;
}

.chapter-num {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent-orange);
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.chapter-title {
  font-size: clamp(1.4rem, 5vw, 1.9rem);
  color: var(--accent);
  line-height: 1.2;
}

.sim-box {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 18px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.sim-label {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.explain {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 10px;
  margin: 10px 0;
  font-size: 0.88rem;
  border-left: 3px solid var(--accent);
}

.explain-title {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 6px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.canvas-area {
  background: var(--bg);
  border-radius: 6px;
  flex: 1;
  min-height: 250px;
  max-height: 300px;
  position: relative;
  overflow: hidden;
  margin: 10px 0;
}

.canvas-area canvas {
  width: 100%;
  height: 100%;
}

.flash-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: 'Space Mono', monospace;
  font-size: 0.95rem;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
  padding: 20px;
  gap: 8px;
  color: var(--accent);
  background: radial-gradient(ellipse at center, rgba(0,212,170,0.2) 0%, transparent 70%);
}

.flash-overlay.show {
  opacity: 1;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 10px 0;
}

.btn {
  font-family: 'Space Mono', monospace;
  background: var(--bg-elevated);
  color: var(--text);
  border: 1px solid var(--border);
  padding: 10px 16px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.15s;
  border-radius: 4px;
  flex: 1;
  min-width: 80px;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.btn:hover {
  background: var(--accent-orange);
  color: var(--bg);
  border-color: var(--accent-orange);
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin: 10px 0;
}

.stat {
  background: var(--bg-elevated);
  padding: 10px 6px;
  border-radius: 6px;
  text-align: center;
}

.stat-value {
  font-family: 'Space Mono', monospace;
  font-size: clamp(0.95rem, 3.5vw, 1.2rem);
  color: var(--accent);
  font-weight: 700;
}

.stat-label {
  font-size: 0.6rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 4px;
}

.log {
  background: var(--bg);
  border-radius: 4px;
  padding: 10px;
  font-family: 'Space Mono', monospace;
  font-size: 0.68rem;
  max-height: 80px;
  overflow-y: auto;
  margin-top: auto;
}

.log-entry {
  padding: 3px 0;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 6px;
}

.log-entry:last-child {
  border-bottom: none;
}

.log-entry.good {
  color: var(--accent);
}

.log-entry.bad {
  color: var(--accent-red);
}

.log-entry.warn {
  color: var(--accent-yellow);
}

.log-entry.neutral {
  color: var(--text-dim);
}

@media (max-width: 600px) {
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>