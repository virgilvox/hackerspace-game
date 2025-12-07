<template>
  <div class="chapter">
    <div class="chapter-header">
      <span class="chapter-number">Chapter 4</span>
      <h2 class="chapter-title">The Trust Economy</h2>
    </div>

    <div class="prose">
      <p>
        Hackerspaces run on trust. Trust that members won't steal tools. Trust that the person
        who borrowed the oscilloscope will return it. Trust that when someone commits to a task,
        they'll follow through.
      </p>

      <p>
        But trust is <span class="highlight">asymmetric</span>: it takes months to build and
        moments to destroy.
      </p>
    </div>

    <div class="sim-container">
      <div class="sim-title">Trust Network</div>

      <p class="text-sm text-gray-400 mb-4">
        Each node is a member. Lines show trust relationships. Thicker = more trust.
        Watch how trust evolves through interactions.
      </p>

      <div class="canvas-wrapper">
        <canvas ref="trustCanvas" :width="canvasSize.width" :height="canvasSize.height"></canvas>
      </div>

      <div class="controls-row">
        <button @click="trustInteraction('positive')" class="btn-action">
          <HeartIcon class="w-4 h-4 inline mr-1" />
          <span class="hidden sm:inline">Positive</span>
        </button>
        <button @click="trustInteraction('negative')" class="btn-action">
          <ExclamationTriangleIcon class="w-4 h-4 inline mr-1" />
          <span class="hidden sm:inline">Negative</span>
        </button>
        <button @click="trustInteraction('betrayal')" class="btn-action text-red-400">
          <XCircleIcon class="w-4 h-4 inline mr-1" />
          <span class="hidden sm:inline">Betrayal</span>
        </button>
        <button @click="resetTrust" class="btn-action">
          <ArrowPathIcon class="w-4 h-4 inline mr-1" />
          <span class="hidden sm:inline">Reset</span>
        </button>
      </div>

      <div class="grid grid-cols-3 gap-2 mb-4">
        <div class="stat-card">
          <div class="stat-value" :class="avgTrustClass">{{ avgTrust }}%</div>
          <div class="stat-label">Avg Trust</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" :class="varianceClass">{{ variance }}</div>
          <div class="stat-label">Variance</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ connections }}</div>
          <div class="stat-label">Connections</div>
        </div>
      </div>

      <div class="event-log">
        <div v-for="(event, i) in events.slice(0, 5)" :key="i" class="log-entry" :class="event.type">
          <component :is="event.icon" class="w-3 h-3 inline mr-1" />
          {{ event.message }}
        </div>
      </div>

      <div class="insight-box">
        <p>
          <strong>Key insight:</strong> Trust networks are fragile. One betrayal can cascade
          through the community, but consistent positive interactions build resilience.
        </p>
      </div>
    </div>

    <div class="prose mt-8">
      <h3 class="text-orange-400 text-xl mb-4">Trust Dynamics</h3>

      <div class="trust-principles">
        <div class="principle">
          <ShieldCheckIcon class="w-6 h-6 text-cyan-400 mb-2" />
          <h4>Trust is Contextual</h4>
          <p>
            You might trust someone with the laser cutter but not with managing finances.
            Different domains require different trust levels.
          </p>
        </div>

        <div class="principle">
          <UserGroupIcon class="w-6 h-6 text-purple-400 mb-2" />
          <h4>Trust is Transitive</h4>
          <p>
            If Alice trusts Bob and Bob trusts Carol, Alice is more likely to give Carol
            a chance. Networks amplify both trust and distrust.
          </p>
        </div>

        <div class="principle">
          <ClockIcon class="w-6 h-6 text-orange-400 mb-2" />
          <h4>Trust Decays</h4>
          <p>
            Without interaction, trust naturally decays. Regular positive interactions
            are needed to maintain relationships.
          </p>
        </div>
      </div>

      <div class="quote-block">
        <p>
          "In low-trust environments, everything becomes political. In high-trust environments,
          politics becomes unnecessary."
        </p>
      </div>

      <h3 class="text-orange-400 text-xl mb-4 mt-8">Building Trust</h3>

      <div class="trust-builders">
        <div class="builder-item">
          <CheckCircleIcon class="w-5 h-5 text-green-400 flex-shrink-0" />
          <div>
            <strong>Follow Through:</strong> Do what you say you'll do, when you said you'd do it.
          </div>
        </div>

        <div class="builder-item">
          <ChatBubbleLeftRightIcon class="w-5 h-5 text-blue-400 flex-shrink-0" />
          <div>
            <strong>Communicate:</strong> Over-communicate rather than under-communicate.
            Surprises erode trust.
          </div>
        </div>

        <div class="builder-item">
          <HandRaisedIcon class="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <div>
            <strong>Own Mistakes:</strong> Admitting errors and making them right builds more
            trust than never making mistakes.
          </div>
        </div>

        <div class="builder-item">
          <GiftIcon class="w-5 h-5 text-purple-400 flex-shrink-0" />
          <div>
            <strong>Give First:</strong> Contributing before asking for something creates
            positive cycles.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  HeartIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  ArrowPathIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  ClockIcon,
  CheckCircleIcon,
  ChatBubbleLeftRightIcon,
  HandRaisedIcon,
  GiftIcon
} from '@heroicons/vue/24/outline'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  trust: number
  id: number
}

interface Link {
  source: number
  target: number
  strength: number
}

const trustCanvas = ref<HTMLCanvasElement>()
const canvasSize = ref({ width: 400, height: 300 })
const nodes = ref<Node[]>([])
const links = ref<Link[]>([])
const events = ref<{message: string, type: string, icon: any}[]>([])
let animationId: number

const avgTrust = computed(() => {
  if (links.value.length === 0) return 0
  const total = links.value.reduce((sum, link) => sum + link.strength, 0)
  return Math.round((total / links.value.length) * 100)
})

const avgTrustClass = computed(() => {
  const trust = avgTrust.value
  if (trust >= 70) return 'text-green-400'
  if (trust >= 40) return 'text-yellow-400'
  return 'text-red-400'
})

const variance = computed(() => {
  if (links.value.length === 0) return 'None'
  const avg = avgTrust.value / 100
  const squaredDiffs = links.value.map(link => Math.pow(link.strength - avg, 2))
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / links.value.length
  if (variance < 0.1) return 'Low'
  if (variance < 0.3) return 'Medium'
  return 'High'
})

const varianceClass = computed(() => {
  const v = variance.value
  if (v === 'Low') return 'text-green-400'
  if (v === 'Medium') return 'text-yellow-400'
  return 'text-red-400'
})

const connections = computed(() => {
  return links.value.filter(l => l.strength > 0.3).length
})

const initNetwork = () => {
  const nodeCount = 8
  nodes.value = []
  links.value = []

  // Create nodes in a circle
  for (let i = 0; i < nodeCount; i++) {
    const angle = (i / nodeCount) * Math.PI * 2
    nodes.value.push({
      x: canvasSize.value.width / 2 + Math.cos(angle) * 100,
      y: canvasSize.value.height / 2 + Math.sin(angle) * 80,
      vx: 0,
      vy: 0,
      trust: 0.7,
      id: i
    })
  }

  // Create initial trust links
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      if (Math.random() > 0.5) {
        links.value.push({
          source: i,
          target: j,
          strength: 0.5 + Math.random() * 0.3
        })
      }
    }
  }

  logEvent('Hackerspace network initialized', 'neutral', ArrowPathIcon)
}

const trustInteraction = (type: 'positive' | 'negative' | 'betrayal') => {
  if (links.value.length === 0) return

  const link = links.value[Math.floor(Math.random() * links.value.length)]

  switch(type) {
    case 'positive':
      link.strength = Math.min(1, link.strength + 0.1)
      logEvent(`Trust increased between members`, 'positive', HeartIcon)
      // Spread some trust to neighbors
      links.value.forEach(l => {
        if (l.source === link.source || l.target === link.target) {
          l.strength = Math.min(1, l.strength + 0.02)
        }
      })
      break

    case 'negative':
      link.strength = Math.max(0, link.strength - 0.15)
      logEvent(`Minor conflict reduced trust`, 'negative', ExclamationTriangleIcon)
      break

    case 'betrayal':
      const oldStrength = link.strength
      link.strength = Math.max(0, link.strength - 0.5)
      logEvent(`Major betrayal! Trust severely damaged`, 'negative', XCircleIcon)
      // Cascade effect
      links.value.forEach(l => {
        if (l.source === link.source || l.target === link.target) {
          l.strength = Math.max(0, l.strength - 0.1)
        }
      })
      break
  }
}

const resetTrust = () => {
  initNetwork()
}

const logEvent = (message: string, type: string, icon: any) => {
  events.value.unshift({ message, type, icon })
  if (events.value.length > 20) events.value.pop()
}

const draw = () => {
  const canvas = trustCanvas.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Clear
  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Update node positions (simple physics)
  nodes.value.forEach(node => {
    // Add some random movement
    node.vx += (Math.random() - 0.5) * 0.2
    node.vy += (Math.random() - 0.5) * 0.2

    // Damping
    node.vx *= 0.95
    node.vy *= 0.95

    // Update position
    node.x += node.vx
    node.y += node.vy

    // Keep in bounds
    if (node.x < 20) node.x = 20
    if (node.x > canvas.width - 20) node.x = canvas.width - 20
    if (node.y < 20) node.y = 20
    if (node.y > canvas.height - 20) node.y = canvas.height - 20
  })

  // Draw links
  links.value.forEach(link => {
    const source = nodes.value[link.source]
    const target = nodes.value[link.target]

    ctx.strokeStyle = link.strength > 0.5 ? '#06b6d4' : link.strength > 0.2 ? '#fbbf24' : '#ef4444'
    ctx.lineWidth = Math.max(0.5, link.strength * 4)
    ctx.globalAlpha = Math.max(0.2, link.strength)

    ctx.beginPath()
    ctx.moveTo(source.x, source.y)
    ctx.lineTo(target.x, target.y)
    ctx.stroke()
  })

  // Draw nodes
  ctx.globalAlpha = 1
  nodes.value.forEach(node => {
    ctx.fillStyle = '#1e293b'
    ctx.strokeStyle = '#06b6d4'
    ctx.lineWidth = 2

    ctx.beginPath()
    ctx.arc(node.x, node.y, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  })

  animationId = requestAnimationFrame(draw)
}

const updateCanvasSize = () => {
  const container = trustCanvas.value?.parentElement
  if (container) {
    const rect = container.getBoundingClientRect()
    canvasSize.value = {
      width: Math.min(680, rect.width - 20),
      height: 300
    }
  }
}

onMounted(() => {
  updateCanvasSize()
  window.addEventListener('resize', updateCanvasSize)
  initNetwork()
  draw()
})

onUnmounted(() => {
  window.removeEventListener('resize', updateCanvasSize)
  if (animationId) cancelAnimationFrame(animationId)
})
</script>

<style scoped>
.canvas-wrapper {
  @apply bg-dark-900 rounded-lg p-2 mb-4 flex items-center justify-center;
}

.stat-card {
  @apply bg-dark-700 p-3 rounded text-center;
}

.stat-value {
  @apply text-xl font-bold mb-1;
}

.stat-label {
  @apply text-xs text-gray-500 uppercase;
}

.controls-row {
  @apply flex gap-2 mb-4 flex-wrap;
}

.btn-action {
  @apply flex-1 px-3 py-2 bg-dark-700 rounded text-xs sm:text-sm;
  @apply hover:bg-dark-600 transition-colors;
  @apply flex items-center justify-center;
}

.event-log {
  @apply bg-dark-900 rounded p-3 mb-4 max-h-32 overflow-y-auto;
}

.log-entry {
  @apply text-xs py-1 border-b border-gray-800 last:border-0 flex items-center;
}

.log-entry.positive { @apply text-cyan-400; }
.log-entry.negative { @apply text-red-400; }
.log-entry.neutral { @apply text-yellow-400; }

.trust-principles {
  @apply grid grid-cols-1 md:grid-cols-3 gap-4 mb-6;
}

.principle {
  @apply bg-dark-700 p-4 rounded-lg;
}

.principle h4 {
  @apply font-bold text-sm mb-2;
}

.principle p {
  @apply text-xs text-gray-400;
}

.trust-builders {
  @apply space-y-3;
}

.builder-item {
  @apply flex gap-3 items-start bg-dark-700 p-3 rounded;
}

.builder-item strong {
  @apply text-sm text-gray-200;
}

.builder-item div {
  @apply text-xs text-gray-400;
}
</style>