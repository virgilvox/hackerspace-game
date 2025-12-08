<template>
  <section class="view network-view">
    <div class="view-content">
      <h3 class="section-title">Building Trust Networks</h3>

      <div class="selection-hint" v-if="!selectedNode">
        <Icon name="hand" :size="20" />
        <p>Click on a person to select them, then choose an action below</p>
      </div>

      <div class="network-container">
        <svg class="network-svg" :viewBox="`0 0 ${svgWidth} ${svgHeight}`">
          <!-- Draw connections -->
          <line
            v-for="connection in connections"
            :key="`${connection.from}-${connection.to}`"
            :x1="nodes[connection.from].x"
            :y1="nodes[connection.from].y"
            :x2="nodes[connection.to].x"
            :y2="nodes[connection.to].y"
            :stroke="connection.strength > 50 ? 'var(--accent)' : 'var(--border)'"
            :stroke-width="connection.strength / 20"
            :opacity="connection.strength / 100"
          />

          <!-- Draw nodes -->
          <g v-for="(node, id) in nodes" :key="id">
            <!-- Larger clickable area for better touch targets -->
            <circle
              v-if="id !== 'you'"
              :cx="node.x"
              :cy="node.y"
              :r="35"
              fill="transparent"
              @click="selectNode(id)"
              class="node-click-area"
            />
            <!-- Visual node -->
            <circle
              :cx="node.x"
              :cy="node.y"
              :r="node.trust / 3 + 12"
              :fill="node.active ? 'var(--accent-orange)' : id === 'you' ? 'var(--text)' : 'var(--accent)'"
              stroke="var(--bg)"
              stroke-width="3"
              @click="selectNode(id)"
              class="node-circle"
              :class="{ 'node-selectable': id !== 'you', 'node-selected': node.active }"
            />
            <!-- Hover ring for better feedback -->
            <circle
              v-if="id !== 'you'"
              :cx="node.x"
              :cy="node.y"
              :r="node.trust / 3 + 18"
              fill="none"
              stroke="var(--accent-orange)"
              stroke-width="2"
              opacity="0"
              class="node-hover-ring"
              :class="{ 'visible': node.active }"
            />
            <text
              :x="node.x"
              :y="node.y + 4"
              text-anchor="middle"
              fill="var(--bg)"
              font-size="12"
              font-family="Space Mono"
              font-weight="bold"
              @click="selectNode(id)"
              class="node-text"
            >
              {{ node.name }}
            </text>
          </g>
        </svg>

        <div class="network-controls">
          <button
            v-for="action in actions"
            :key="action.type"
            @click="performAction(action.type)"
            :disabled="!selectedNode"
            class="action-btn"
          >
            <Icon :name="action.icon" :size="16" />
            <span>{{ action.label }}</span>
          </button>
        </div>
      </div>

      <div class="network-stats">
        <div class="stat">
          <span class="stat-label">Network Trust</span>
          <span class="stat-value">{{ totalTrust }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Connections</span>
          <span class="stat-value">{{ connections.length }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Avg Strength</span>
          <span class="stat-value">{{ avgStrength }}%</span>
        </div>
      </div>

      <div class="message-box" v-if="message">
        <Icon name="info" :size="16" />
        <p>{{ message }}</p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>See betrayal effects</span>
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

interface Node {
  x: number
  y: number
  name: string
  trust: number
  active: boolean
}

interface Connection {
  from: string
  to: string
  strength: number
}

const svgWidth = 400
const svgHeight = 300
const selectedNode = ref<string | null>(null)
const message = ref('')

const nodes = ref<Record<string, Node>>({
  you: { x: 200, y: 150, name: 'You', trust: 50, active: false },
  alice: { x: 100, y: 80, name: 'Alice', trust: 40, active: false },
  bob: { x: 300, y: 80, name: 'Bob', trust: 45, active: false },
  carol: { x: 100, y: 220, name: 'Carol', trust: 35, active: false },
  dave: { x: 300, y: 220, name: 'Dave', trust: 30, active: false }
})

const connections = ref<Connection[]>([
  { from: 'you', to: 'alice', strength: 60 },
  { from: 'you', to: 'bob', strength: 40 }
])

const actions = [
  { type: 'help', icon: 'heart', label: 'Help' },
  { type: 'vouch', icon: 'shield', label: 'Vouch' },
  { type: 'introduce', icon: 'users', label: 'Introduce' }
]

const totalTrust = computed(() =>
  Object.values(nodes.value).reduce((sum, node) => sum + node.trust, 0)
)

const avgStrength = computed(() => {
  if (connections.value.length === 0) return 0
  const sum = connections.value.reduce((acc, c) => acc + c.strength, 0)
  return Math.round(sum / connections.value.length)
})

const selectNode = (id: string) => {
  if (id === 'you') return

  // Reset all active states
  Object.values(nodes.value).forEach(node => node.active = false)

  if (selectedNode.value === id) {
    selectedNode.value = null
  } else {
    selectedNode.value = id
    nodes.value[id].active = true
  }
}

const performAction = (type: string) => {
  if (!selectedNode.value) return

  const target = nodes.value[selectedNode.value]
  const existingConnection = connections.value.find(
    c => (c.from === 'you' && c.to === selectedNode.value) ||
         (c.to === 'you' && c.from === selectedNode.value)
  )

  switch(type) {
    case 'help':
      target.trust = Math.min(100, target.trust + 10)
      if (existingConnection) {
        existingConnection.strength = Math.min(100, existingConnection.strength + 15)
      } else {
        connections.value.push({
          from: 'you',
          to: selectedNode.value,
          strength: 30
        })
      }
      message.value = `You helped ${target.name}. Trust increased!`
      break

    case 'vouch':
      if (existingConnection && existingConnection.strength > 50) {
        // Can only vouch if strong connection exists
        const otherNodes = Object.keys(nodes.value).filter(
          id => id !== 'you' && id !== selectedNode.value &&
          !connections.value.some(c =>
            (c.from === selectedNode.value && c.to === id) ||
            (c.to === selectedNode.value && c.from === id)
          )
        )

        if (otherNodes.length > 0) {
          const newTarget = otherNodes[0]
          connections.value.push({
            from: selectedNode.value,
            to: newTarget,
            strength: 40
          })
          message.value = `You vouched for ${target.name} to ${nodes.value[newTarget].name}`
        }
      } else {
        message.value = 'Need stronger trust to vouch'
      }
      break

    case 'introduce':
      // Find unconnected nodes
      const unconnected = Object.keys(nodes.value).filter(
        id => id !== 'you' && id !== selectedNode.value &&
        connections.value.some(c =>
          (c.from === 'you' && c.to === id) || (c.to === 'you' && c.from === id)
        ) &&
        !connections.value.some(c =>
          (c.from === selectedNode.value && c.to === id) ||
          (c.to === selectedNode.value && c.from === id)
        )
      )

      if (unconnected.length > 0) {
        connections.value.push({
          from: selectedNode.value,
          to: unconnected[0],
          strength: 25
        })
        message.value = `Introduced ${target.name} to ${nodes.value[unconnected[0]].name}`
      }
      break
  }

  setTimeout(() => {
    message.value = ''
  }, 2000)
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
  color: var(--accent);
  text-align: center;
  margin-bottom: 32px;
}

.selection-hint {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: fadeIn 0.5s ease-out;
}

.selection-hint p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--accent);
}

.network-container {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.network-svg {
  width: 100%;
  height: 300px;
  margin-bottom: 20px;
}

.node-circle {
  cursor: pointer;
  transition: all 0.3s;
}

.node-circle:hover {
  filter: brightness(1.2);
}

.node-circle.node-selectable {
  cursor: pointer;
  animation: pulse-hint 2s infinite;
}

.node-circle.node-selectable:hover {
  transform: scale(1.1);
  filter: brightness(1.3);
}

.node-circle.node-selected {
  stroke: var(--accent-orange);
  stroke-width: 4;
  filter: drop-shadow(0 0 8px var(--accent-orange));
}

@keyframes pulse-hint {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.node-click-area {
  cursor: pointer;
  transition: all 0.3s;
}

.node-click-area:hover + .node-circle.node-selectable {
  transform: scale(1.1);
  filter: brightness(1.3);
}

.node-hover-ring {
  transition: opacity 0.3s;
  pointer-events: none;
}

.node-hover-ring.visible {
  opacity: 0.6;
  animation: pulse-ring 1.5s infinite;
}

@keyframes pulse-ring {
  0% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(1.05); }
  100% { opacity: 0.6; transform: scale(1); }
}

.node-text {
  cursor: pointer;
  pointer-events: none;
  user-select: none;
}

.network-controls {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.action-btn {
  font-family: 'Space Mono', monospace;
  background: var(--bg-elevated);
  color: var(--text);
  border: 1px solid var(--border);
  padding: 8px 16px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 6px;
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-btn:not(:disabled):hover {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
}

.network-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 24px;
  gap: 16px;
}

.stat {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 12px 16px;
  text-align: center;
  flex: 1;
}

.stat-label {
  display: block;
  font-size: 0.8rem;
  color: var(--text-dim);
  margin-bottom: 4px;
}

.stat-value {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
}

.message-box {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.message-box p {
  margin: 0;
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
  .network-controls {
    flex-wrap: wrap;
  }

  .network-stats {
    flex-direction: column;
  }
}
</style>