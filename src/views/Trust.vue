<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-4xl font-mono font-bold gradient-text mb-4">Trust Network</h1>
      <p class="text-gray-400">Visualize and understand trust dynamics in the community</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <div class="sim-container">
          <canvas ref="trustCanvas" class="w-full h-96 bg-dark-900 rounded-lg"></canvas>

          <div class="mt-4 flex flex-wrap gap-2">
            <button @click="simulateInteraction('positive')" class="btn-secondary">
              <PlusCircleIcon class="w-5 h-5 inline mr-2" />
              Positive Interaction
            </button>
            <button @click="simulateInteraction('negative')" class="btn-secondary">
              <MinusCircleIcon class="w-5 h-5 inline mr-2" />
              Negative Interaction
            </button>
            <button @click="simulateInteraction('betrayal')" class="btn-secondary">
              <ExclamationTriangleIcon class="w-5 h-5 inline mr-2" />
              Betrayal Event
            </button>
            <button @click="resetNetwork" class="btn-secondary">
              <ArrowPathIcon class="w-5 h-5 inline mr-2" />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card">
          <h3 class="text-lg font-mono font-bold mb-4">Network Statistics</h3>

          <div class="space-y-4">
            <div class="stat-card">
              <div class="text-2xl font-mono text-cyan-400">{{ avgTrust }}%</div>
              <div class="text-xs text-gray-400 uppercase mt-1">Average Trust</div>
            </div>

            <div class="stat-card">
              <div class="text-2xl font-mono" :class="varianceColor">{{ trustVariance }}</div>
              <div class="text-xs text-gray-400 uppercase mt-1">Variance</div>
            </div>

            <div class="stat-card">
              <div class="text-2xl font-mono text-orange-400">{{ cliqueCount }}</div>
              <div class="text-xs text-gray-400 uppercase mt-1">Cliques</div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 class="text-lg font-mono font-bold mb-4">Trust Patterns</h3>

          <div class="space-y-3 text-sm">
            <div>
              <h4 class="font-bold text-cyan-400">Betrayal Cascade</h4>
              <p class="text-gray-400 text-xs mt-1">
                One violation affects the whole network
              </p>
            </div>

            <div>
              <h4 class="font-bold text-orange-400">Clique Formation</h4>
              <p class="text-gray-400 text-xs mt-1">
                Uneven trust creates subgroups
              </p>
            </div>

            <div>
              <h4 class="font-bold text-purple-400">Newcomer Barrier</h4>
              <p class="text-gray-400 text-xs mt-1">
                New members start at zero trust
              </p>
            </div>
          </div>
        </div>

        <EventLog :events="trustEvents" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import {
  PlusCircleIcon,
  MinusCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon
} from '@heroicons/vue/24/outline'
import EventLog from '@/components/simulation/EventLog.vue'

const trustCanvas = ref<HTMLCanvasElement>()
const avgTrust = ref(75)
const trustVariance = ref('Low')
const cliqueCount = ref(1)
const trustEvents = ref<Array<{id: string, message: string, type: 'positive' | 'negative' | 'neutral', timestamp: Date}>>([])

interface TrustNode {
  x: number
  y: number
  vx: number
  vy: number
  type: string
  trust: Map<number, number>
}

let nodes: TrustNode[] = []
let animationId: number | null = null
let ctx: CanvasRenderingContext2D | null = null

const varianceColor = computed(() => {
  switch(trustVariance.value) {
    case 'High': return 'text-red-400'
    case 'Medium': return 'text-yellow-400'
    default: return 'text-green-400'
  }
})

onMounted(() => {
  if (!trustCanvas.value) return
  ctx = trustCanvas.value.getContext('2d')
  trustCanvas.value.width = trustCanvas.value.offsetWidth
  trustCanvas.value.height = 384
  initializeNetwork()
  animate()
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
})

const initializeNetwork = () => {
  nodes = []
  const types = ['🔧', '🔧', '💬', '👀', '👀', '🌱', '⭐']

  for (let i = 0; i < 7; i++) {
    const node: TrustNode = {
      x: 100 + (i % 4) * 150 + Math.random() * 50,
      y: 100 + Math.floor(i / 4) * 150 + Math.random() * 50,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      type: types[i],
      trust: new Map()
    }

    for (let j = 0; j < 7; j++) {
      if (i !== j) {
        node.trust.set(j, 50 + Math.random() * 30)
      }
    }

    nodes.push(node)
  }

  updateStats()
  addEvent('Trust network initialized', 'neutral')
}

const animate = () => {
  if (!ctx || !trustCanvas.value) return

  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, trustCanvas.value.width, trustCanvas.value.height)

  // Update positions with slight movement
  nodes.forEach(node => {
    node.x += node.vx
    node.y += node.vy

    if (node.x < 50 || node.x > trustCanvas.value!.width - 50) node.vx *= -1
    if (node.y < 50 || node.y > trustCanvas.value!.height - 50) node.vy *= -1
  })

  // Draw connections
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const trust = (nodes[i].trust.get(j) || 0 + nodes[j].trust.get(i) || 0) / 2

      if (trust > 30) {
        ctx.beginPath()
        ctx.moveTo(nodes[i].x, nodes[i].y)
        ctx.lineTo(nodes[j].x, nodes[j].y)

        if (trust > 70) ctx.strokeStyle = '#00d4aa'
        else if (trust > 50) ctx.strokeStyle = '#ffd166'
        else ctx.strokeStyle = '#ef476f'

        ctx.lineWidth = trust / 30
        ctx.globalAlpha = trust / 100
        ctx.stroke()
        ctx.globalAlpha = 1
      }
    }
  }

  // Draw nodes
  nodes.forEach(node => {
    ctx!.beginPath()
    ctx!.arc(node.x, node.y, 25, 0, Math.PI * 2)
    ctx!.fillStyle = '#242424'
    ctx!.fill()
    ctx!.strokeStyle = '#00d4aa'
    ctx!.lineWidth = 2
    ctx!.stroke()

    ctx!.font = '20px Arial'
    ctx!.textAlign = 'center'
    ctx!.textBaseline = 'middle'
    ctx!.fillStyle = '#ffffff'
    ctx!.fillText(node.type, node.x, node.y)
  })

  animationId = requestAnimationFrame(animate)
}

const simulateInteraction = (type: 'positive' | 'negative' | 'betrayal') => {
  const i = Math.floor(Math.random() * nodes.length)
  let j = Math.floor(Math.random() * nodes.length)
  while (j === i) j = Math.floor(Math.random() * nodes.length)

  switch(type) {
    case 'positive': {
      const change = 5 + Math.random() * 10
      nodes[i].trust.set(j, Math.min(100, (nodes[i].trust.get(j) || 50) + change))
      nodes[j].trust.set(i, Math.min(100, (nodes[j].trust.get(i) || 50) + change * 0.5))
      addEvent(`${nodes[i].type} helped ${nodes[j].type} - trust grows`, 'positive')
      break
    }
    case 'negative': {
      const change = 5 + Math.random() * 10
      nodes[i].trust.set(j, Math.max(0, (nodes[i].trust.get(j) || 50) - change))
      addEvent(`${nodes[i].type} disappointed ${nodes[j].type}`, 'negative')
      break
    }
    case 'betrayal': {
      nodes[i].trust.set(j, Math.max(0, (nodes[i].trust.get(j) || 50) - 40))
      nodes[j].trust.set(i, Math.max(0, (nodes[j].trust.get(i) || 50) - 50))

      nodes.forEach((node, k) => {
        if (k !== i && k !== j) {
          node.trust.set(i, Math.max(0, (node.trust.get(i) || 50) - 15))
        }
      })
      addEvent(`BETRAYAL: ${nodes[i].type} broke ${nodes[j].type}'s trust - ripple effect`, 'negative')
      break
    }
  }

  updateStats()
}

const updateStats = () => {
  let totalTrust = 0
  let count = 0
  const trustValues: number[] = []

  nodes.forEach(node => {
    node.trust.forEach(t => {
      totalTrust += t
      trustValues.push(t)
      count++
    })
  })

  const avg = Math.round(totalTrust / count)
  avgTrust.value = avg

  const variance = trustValues.reduce((sum, t) => sum + Math.pow(t - avg, 2), 0) / count

  if (variance > 400) {
    trustVariance.value = 'High'
    cliqueCount.value = 3
  } else if (variance > 200) {
    trustVariance.value = 'Medium'
    cliqueCount.value = 2
  } else {
    trustVariance.value = 'Low'
    cliqueCount.value = 1
  }
}

const resetNetwork = () => {
  initializeNetwork()
  trustEvents.value = []
  addEvent('Trust network reset', 'neutral')
}

const addEvent = (message: string, type: 'positive' | 'negative' | 'neutral') => {
  trustEvents.value.unshift({
    id: Date.now().toString(),
    message,
    type,
    timestamp: new Date()
  })
  if (trustEvents.value.length > 20) {
    trustEvents.value.pop()
  }
}
</script>