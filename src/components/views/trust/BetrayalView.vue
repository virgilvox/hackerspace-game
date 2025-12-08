<template>
  <section class="view betrayal-view">
    <div class="view-content">
      <h3 class="section-title">The Ripple Effect</h3>

      <div class="betrayal-scenario">
        <p class="scenario-setup">
          Bob borrowed expensive tools and never returned them...
        </p>

        <div class="ripple-visualization">
          <svg :viewBox="`0 0 ${svgWidth} ${svgHeight}`">
            <!-- Draw trust connections -->
            <line
              v-for="(conn, i) in connections"
              :key="i"
              :x1="conn.x1"
              :y1="conn.y1"
              :x2="conn.x2"
              :y2="conn.y2"
              :stroke="conn.broken ? 'var(--accent-red)' : 'var(--accent)'"
              :stroke-width="conn.broken ? 1 : 2"
              :stroke-dasharray="conn.broken ? '5,5' : 'none'"
              :opacity="conn.broken ? 0.5 : 1"
            />

            <!-- Draw people nodes -->
            <g v-for="person in people" :key="person.id">
              <!-- Clickable area for Bob -->
              <circle
                v-if="person.id === 'bob'"
                :cx="person.x"
                :cy="person.y"
                :r="35"
                fill="transparent"
                @click="triggerBetrayal"
                class="betrayer-click-area"
              />
              <!-- Visual node -->
              <circle
                :cx="person.x"
                :cy="person.y"
                :r="22"
                :fill="person.affected ? 'var(--accent-red)' : person.id === 'bob' ? 'var(--accent-orange)' : 'var(--accent)'"
                stroke="var(--bg)"
                stroke-width="3"
                @click="person.id === 'bob' ? triggerBetrayal() : null"
                class="person-node"
                :class="{ 'clickable': person.id === 'bob' && !betrayalTriggered, 'affected': person.affected }"
              />
              <!-- Pulse ring for Bob before betrayal -->
              <circle
                v-if="person.id === 'bob' && !betrayalTriggered"
                :cx="person.x"
                :cy="person.y"
                :r="30"
                fill="none"
                stroke="var(--accent-orange)"
                stroke-width="2"
                opacity="0.6"
                class="bob-pulse-ring"
              />
              <text
                :x="person.x"
                :y="person.y + 4"
                text-anchor="middle"
                fill="var(--bg)"
                font-size="12"
                font-family="Space Mono"
                font-weight="bold"
                @click="person.id === 'bob' ? triggerBetrayal() : null"
                class="person-text"
              >
                {{ person.name }}
              </text>
            </g>

            <!-- Ripple circles emanating from Bob -->
            <circle
              v-for="ripple in ripples"
              :key="ripple.id"
              :cx="bobX"
              :cy="bobY"
              :r="ripple.r"
              fill="none"
              stroke="var(--accent-red)"
              :stroke-width="2"
              :opacity="ripple.opacity"
            />
          </svg>
        </div>

        <div class="click-hint" v-if="!betrayalTriggered">
          Click on Bob to trigger the betrayal
        </div>
      </div>

      <div class="effects-list" v-if="betrayalTriggered">
        <div
          v-for="(effect, i) in effects"
          :key="i"
          class="effect-item"
          :style="{ animationDelay: i * 0.3 + 's' }"
        >
          <Icon name="chevron-right" :size="16" />
          <span>{{ effect }}</span>
        </div>
      </div>

      <div class="trust-metrics" v-if="betrayalTriggered">
        <div class="metric">
          <span class="metric-label">Direct impact</span>
          <span class="metric-value">-{{ directLoss }} trust</span>
        </div>
        <div class="metric">
          <span class="metric-label">Network impact</span>
          <span class="metric-value">-{{ networkLoss }} trust</span>
        </div>
        <div class="metric">
          <span class="metric-label">Recovery time</span>
          <span class="metric-value">{{ recoveryTime }} months</span>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Trust patterns</span>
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
const svgHeight = 300
const betrayalTriggered = ref(false)
const directLoss = ref(80)
const networkLoss = ref(240)
const recoveryTime = ref(6)

const bobX = computed(() => people.value.find(p => p.id === 'bob')?.x || 200)
const bobY = computed(() => people.value.find(p => p.id === 'bob')?.y || 150)

const people = ref([
  { id: 'bob', name: 'Bob', x: 200, y: 150, affected: false },
  { id: 'alice', name: 'Alice', x: 100, y: 100, affected: false },
  { id: 'carol', name: 'Carol', x: 300, y: 100, affected: false },
  { id: 'dave', name: 'Dave', x: 100, y: 200, affected: false },
  { id: 'eve', name: 'Eve', x: 300, y: 200, affected: false },
  { id: 'frank', name: 'Frank', x: 200, y: 50, affected: false }
])

const connections = ref([
  { x1: 200, y1: 150, x2: 100, y2: 100, broken: false },
  { x1: 200, y1: 150, x2: 300, y2: 100, broken: false },
  { x1: 200, y1: 150, x2: 100, y2: 200, broken: false },
  { x1: 200, y1: 150, x2: 300, y2: 200, broken: false },
  { x1: 100, y1: 100, x2: 200, y2: 50, broken: false },
  { x1: 300, y1: 100, x2: 200, y2: 50, broken: false }
])

const ripples = ref<Array<{ id: number; r: number; opacity: number }>>([])

const effects = [
  'Alice stops lending her tools to anyone',
  'Carol requires deposits for equipment loans',
  'Dave starts locking his workspace',
  'Eve stops accepting new members\' projects',
  'Frank proposes surveillance cameras'
]

const triggerBetrayal = () => {
  if (betrayalTriggered.value) return

  betrayalTriggered.value = true

  // Mark Bob as affected immediately
  people.value[0].affected = true

  // Create ripple animation
  let rippleCount = 0
  const rippleInterval = setInterval(() => {
    rippleCount++
    const newRipple = { id: rippleCount, r: 20, opacity: 1 }
    ripples.value.push(newRipple)

    // Animate the ripple
    const animateRipple = setInterval(() => {
      newRipple.r += 5
      newRipple.opacity -= 0.02

      // Affect people as ripple passes them
      people.value.forEach(person => {
        if (person.id !== 'bob') {
          const distance = Math.sqrt(
            Math.pow(person.x - bobX.value, 2) + Math.pow(person.y - bobY.value, 2)
          )
          if (distance < newRipple.r && !person.affected) {
            person.affected = true
          }
        }
      })

      // Break connections as ripple passes
      connections.value.forEach(conn => {
        const midX = (conn.x1 + conn.x2) / 2
        const midY = (conn.y1 + conn.y2) / 2
        const distance = Math.sqrt(
          Math.pow(midX - bobX.value, 2) + Math.pow(midY - bobY.value, 2)
        )
        if (distance < newRipple.r) {
          conn.broken = true
        }
      })

      if (newRipple.opacity <= 0) {
        clearInterval(animateRipple)
        ripples.value = ripples.value.filter(r => r.id !== newRipple.id)
      }
    }, 50)

    if (rippleCount >= 3) {
      clearInterval(rippleInterval)
    }
  }, 500)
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
  margin-bottom: 24px;
}

.betrayal-scenario {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.scenario-setup {
  text-align: center;
  font-size: 1.1rem;
  margin-bottom: 24px;
  color: var(--accent-orange);
}

.ripple-visualization {
  cursor: pointer;
  margin-bottom: 16px;
}

.ripple-visualization svg {
  width: 100%;
  height: 300px;
}

.click-hint {
  text-align: center;
  font-size: 0.9rem;
  color: var(--text-dim);
  font-style: italic;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

.betrayer-click-area {
  cursor: pointer;
  transition: all 0.3s;
}

.betrayer-click-area:hover + .person-node {
  transform: scale(1.1);
  filter: brightness(1.2);
}

.person-node {
  transition: all 0.3s;
}

.person-node.clickable {
  cursor: pointer;
  filter: brightness(1.1);
}

.person-node.clickable:hover {
  transform: scale(1.1);
  filter: brightness(1.3);
}

.person-node.affected {
  animation: affect-pulse 0.6s ease-out;
}

.bob-pulse-ring {
  animation: bob-pulse 1.5s infinite;
  pointer-events: none;
}

@keyframes bob-pulse {
  0%, 100% { opacity: 0.8; transform: scale(1); }
  50% { opacity: 0.3; transform: scale(1.2); }
}

@keyframes affect-pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.person-text {
  pointer-events: none;
  user-select: none;
}

.effects-list {
  margin-bottom: 32px;
}

.effect-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin: 8px 0;
  background: rgba(239, 71, 111, 0.1);
  border-left: 3px solid var(--accent-red);
  border-radius: 0 6px 6px 0;
  opacity: 0;
  animation: slideIn 0.6s ease-out forwards;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.trust-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
}

.metric {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 16px;
  text-align: center;
}

.metric-label {
  display: block;
  font-size: 0.8rem;
  color: var(--text-dim);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.metric-value {
  font-family: 'Space Mono', monospace;
  font-size: 1.3rem;
  color: var(--accent-red);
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