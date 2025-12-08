<template>
  <div class="sustainability-cycle">
    <!-- Explainer with Graph -->
    <div class="explainer">
      <h3>The Natural Cycle</h3>
      <p>
        Every hackerspace follows a predictable lifecycle. Understanding where you are in the cycle
        helps you anticipate challenges and prepare for what's next.
      </p>

      <!-- SVG Graph of the Cycle -->
      <div class="cycle-graph">
        <svg viewBox="0 0 600 300" class="graph-svg">
          <!-- Grid lines -->
          <line v-for="y in [60, 120, 180, 240]" :key="`h-${y}`"
            :x1="40" :y1="y" :x2="560" :y2="y"
            stroke="var(--border)" stroke-dasharray="2,2" opacity="0.3" />

          <!-- Axes -->
          <line x1="40" y1="20" x2="40" y2="260" stroke="var(--border)" />
          <line x1="40" y1="260" x2="560" y2="260" stroke="var(--border)" />

          <!-- Y-axis labels -->
          <text x="30" y="60" text-anchor="end" class="axis-label">High</text>
          <text x="30" y="150" text-anchor="end" class="axis-label">Mid</text>
          <text x="30" y="240" text-anchor="end" class="axis-label">Low</text>
          <text x="15" y="150" text-anchor="middle" class="axis-label"
            transform="rotate(-90 15 150)">Energy & Trust</text>

          <!-- The Cycle Curve -->
          <path :d="cyclePath"
            fill="none"
            stroke="var(--accent-cyan)"
            stroke-width="3"
            stroke-linecap="round" />

          <!-- Phase markers -->
          <g v-for="(phase, i) in graphPhases" :key="`phase-${i}`">
            <circle :cx="phase.x" :cy="phase.y" r="6"
              :fill="i === hoveredPhase ? 'var(--accent)' : 'var(--bg-card)'"
              stroke="var(--accent-cyan)" stroke-width="2"
              @mouseenter="hoveredPhase = i"
              @mouseleave="hoveredPhase = null"
              style="cursor: pointer" />
            <text :x="phase.x" :y="phase.y - 12"
              text-anchor="middle"
              class="phase-label"
              :style="{ fill: i === hoveredPhase ? 'var(--accent)' : 'var(--text-dim)' }">
              {{ phase.name }}
            </text>
          </g>

          <!-- The Dip annotation -->
          <g v-if="hoveredPhase === 4">
            <rect x="340" y="180" width="100" height="60"
              fill="var(--bg)" stroke="var(--accent-red)"
              stroke-width="1" rx="4" opacity="0.9" />
            <text x="390" y="200" text-anchor="middle" class="dip-label">THE DIP</text>
            <text x="390" y="220" text-anchor="middle" class="dip-desc">
              Crisis point where
            </text>
            <text x="390" y="232" text-anchor="middle" class="dip-desc">
              many spaces fail
            </text>
          </g>
        </svg>
      </div>

      <div class="insight">
        <Icon name="lightbulb" :size="16" />
        <div>
          <strong>The Dip is inevitable.</strong> It's not a failure of your community—it's a natural
          part of growth. Spaces that survive it become stronger and more resilient.
        </div>
      </div>
    </div>

    <!-- Interactive Simulation -->
    <div class="sim-box">
      <div class="sim-label">
        <Icon name="activity" :size="16" />
        Interactive: Navigate the Lifecycle
      </div>

      <!-- Phase Track -->
      <div class="phase-track">
        <div class="track-line"></div>
        <button v-for="(phase, i) in phases" :key="`track-${i}`"
          class="phase-dot"
          :class="{ active: currentPhase === i }"
          @click="setPhase(i)">
          <Icon :name="phase.icon" :size="20" />
          <span class="phase-name">{{ phase.name }}</span>
        </button>
      </div>

      <!-- Phase Details -->
      <div class="phase-details">
        <div class="phase-header">
          <Icon :name="phases[currentPhase].icon" :size="20" />
          <h4>Phase {{ currentPhase + 1 }}: {{ phases[currentPhase].name }}</h4>
        </div>
        <p>{{ phases[currentPhase].description }}</p>

        <!-- Characteristics -->
        <div class="characteristics">
          <div class="char-item" v-for="(value, key) in phases[currentPhase].stats" :key="key">
            <span class="char-label">{{ formatStatLabel(key) }}:</span>
            <span class="char-value" :class="getStatClass(key, value)">{{ value }}</span>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="controls">
        <button class="btn" @click="playthrough" :disabled="isPlaying">
          <Icon name="play" :size="16" />
          Auto-Play Cycle
        </button>
        <button class="btn" @click="pause" :disabled="!isPlaying">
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
          <div class="stat-value">{{ phases[currentPhase].stats.members }}</div>
          <div class="stat-label">Members</div>
        </div>
        <div class="stat">
          <div class="stat-value" :class="getStatClass('energy', phases[currentPhase].stats.energy)">
            {{ phases[currentPhase].stats.energy }}
          </div>
          <div class="stat-label">Energy</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ phases[currentPhase].stats.structure }}</div>
          <div class="stat-label">Structure</div>
        </div>
        <div class="stat">
          <div class="stat-value" :class="getStatClass('risk', phases[currentPhase].stats.risk)">
            {{ phases[currentPhase].stats.risk }}
          </div>
          <div class="stat-label">Risk</div>
        </div>
      </div>

      <!-- Common Patterns -->
      <div class="patterns">
        <h4>Common Patterns at This Phase:</h4>
        <div class="pattern-list">
          <div v-for="pattern in phases[currentPhase].patterns" :key="pattern"
            class="pattern-item">
            <Icon name="chevron-right" :size="14" />
            {{ pattern }}
          </div>
        </div>
      </div>
    </div>

    <!-- Best Configuration Demo -->
    <div class="best-config">
      <h4>Navigating {{ phases[currentPhase].name }} Successfully</h4>
      <button class="btn accent" @click="showBestPractices">
        <Icon name="star" :size="16" />
        Show Best Practices
      </button>

      <div v-if="showingBest" class="best-practices">
        <div v-for="practice in phases[currentPhase].bestPractices" :key="practice"
          class="practice-item">
          <Icon name="check-circle" :size="16" />
          {{ practice }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Phase {
  name: string
  icon: string
  description: string
  stats: {
    members: string | number
    energy: string
    structure: string
    risk: string
  }
  patterns: string[]
  bestPractices: string[]
}

const phases: Phase[] = [
  {
    name: 'Founding',
    icon: 'sprout',
    description: 'Small group of motivated founders with shared vision. High energy, high trust, informal governance. Everyone knows everyone.',
    stats: {
      members: '5-10',
      energy: 'High',
      structure: 'None',
      risk: 'Low'
    },
    patterns: [
      'Founders do most of the work',
      'Decisions made quickly and informally',
      'Strong sense of ownership and purpose',
      'Resources are scarce but creativity is high'
    ],
    bestPractices: [
      'Document your vision and values early',
      'Start building community rituals and traditions',
      'Keep overhead low, focus on member value',
      'Build trust through small wins'
    ]
  },
  {
    name: 'Growth',
    icon: 'trending-up',
    description: 'Word spreads. New members join weekly. Exciting projects everywhere. Founders still carry most of the organizational load.',
    stats: {
      members: '20-40',
      energy: 'High',
      structure: 'Minimal',
      risk: 'Low'
    },
    patterns: [
      'New members bring fresh energy and ideas',
      'Space feels vibrant and chaotic',
      'Informal systems start to strain',
      'First signs of founder burnout'
    ],
    bestPractices: [
      'Create onboarding processes for new members',
      'Start delegating responsibilities',
      'Document tribal knowledge before it\'s lost',
      'Establish clear communication channels'
    ]
  },
  {
    name: 'Structure',
    icon: 'layers',
    description: 'Need for rules and processes becomes clear. First major conflicts arise. Governance debates consume meeting time.',
    stats: {
      members: '40-80',
      energy: 'Medium',
      structure: 'Forming',
      risk: 'Medium'
    },
    patterns: [
      'Clash between old guard and new members',
      'Meetings become longer and less productive',
      'Some members feel excluded from decisions',
      'Resources disputes emerge'
    ],
    bestPractices: [
      'Implement clear governance before crisis hits',
      'Create formal conflict resolution processes',
      'Balance structure with maintaining culture',
      'Rotate leadership responsibilities'
    ]
  },
  {
    name: 'Maturity',
    icon: 'building',
    description: 'Stable systems and processes. Regular events and classes. Some founder burnout. New leadership gradually emerges.',
    stats: {
      members: '60-100',
      energy: 'Medium',
      structure: 'Established',
      risk: 'Medium'
    },
    patterns: [
      'Predictable operations and events',
      'Less innovation, more maintenance',
      'Cliques and subgroups form',
      'Financial pressures increase'
    ],
    bestPractices: [
      'Invest in leadership development',
      'Create sustainability fund for downturns',
      'Regularly celebrate wins and milestones',
      'Stay connected to original mission'
    ]
  },
  {
    name: 'Crisis',
    icon: 'zap',
    description: 'Major conflict erupts or key members burn out. Membership drops. Existential questions dominate discussions.',
    stats: {
      members: '30-60',
      energy: 'Low',
      structure: 'Contested',
      risk: 'High'
    },
    patterns: [
      'Mass exodus of members',
      'Financial crisis looms',
      'Bitter conflicts over direction',
      'Core volunteers exhausted'
    ],
    bestPractices: [
      'Focus on core mission, cut non-essentials',
      'Bring in outside mediation if needed',
      'Be transparent about challenges',
      'Look for new energy and leadership'
    ]
  },
  {
    name: 'Renewal',
    icon: 'refresh-cw',
    description: 'Either new energy revitalizes the space, or it slowly fades. If renewed, the cycle begins again with hard-won wisdom.',
    stats: {
      members: '?',
      energy: 'Variable',
      structure: 'Reformed',
      risk: 'Variable'
    },
    patterns: [
      'New generation takes leadership',
      'Return to core values',
      'Simplified operations',
      'Either rebirth or slow decline'
    ],
    bestPractices: [
      'Learn from past mistakes',
      'Rebuild with sustainable practices',
      'Focus on member needs, not nostalgia',
      'Document lessons for future cycles'
    ]
  }
]

const currentPhase = ref(0)
const isPlaying = ref(false)
const showingBest = ref(false)
const hoveredPhase = ref<number | null>(null)
let playInterval: NodeJS.Timeout | null = null

// Graph phases with x,y coordinates
const graphPhases = computed(() => [
  { name: 'Found', x: 80, y: 80 },
  { name: 'Grow', x: 180, y: 60 },
  { name: 'Structure', x: 280, y: 100 },
  { name: 'Mature', x: 380, y: 120 },
  { name: 'Crisis', x: 450, y: 200 },
  { name: 'Renew?', x: 520, y: 160 }
])

// SVG path for the cycle curve
const cyclePath = computed(() => {
  const points = graphPhases.value
  let path = `M ${points[0].x} ${points[0].y}`

  // Use quadratic bezier curves for smooth transitions
  path += ` Q 130,50 ${points[1].x},${points[1].y}`
  path += ` Q 230,70 ${points[2].x},${points[2].y}`
  path += ` Q 330,110 ${points[3].x},${points[3].y}`
  path += ` Q 420,180 ${points[4].x},${points[4].y}`
  path += ` Q 485,190 ${points[5].x},${points[5].y}`

  return path
})

function setPhase(index: number) {
  currentPhase.value = index
  showingBest.value = false
}

function playthrough() {
  if (isPlaying.value) return
  isPlaying.value = true

  playInterval = setInterval(() => {
    currentPhase.value = (currentPhase.value + 1) % phases.length
    if (currentPhase.value === 0) {
      pause()
    }
  }, 3000)
}

function pause() {
  isPlaying.value = false
  if (playInterval) {
    clearInterval(playInterval)
    playInterval = null
  }
}

function reset() {
  pause()
  currentPhase.value = 0
  showingBest.value = false
}

function showBestPractices() {
  showingBest.value = !showingBest.value
}

function formatStatLabel(key: string): string {
  return key.charAt(0).toUpperCase() + key.slice(1)
}

function getStatClass(key: string, value: string): string {
  if (key === 'energy') {
    return value === 'High' ? 'high' : value === 'Low' ? 'low' : 'medium'
  }
  if (key === 'risk') {
    return value === 'High' ? 'low' : value === 'Low' ? 'high' : 'medium'
  }
  return ''
}
</script>

<style scoped>
.sustainability-cycle {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* Graph Visualization */
.cycle-graph {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
  margin: 1.5rem 0;
}

.graph-svg {
  width: 100%;
  height: auto;
  max-width: 600px;
  margin: 0 auto;
  display: block;
}

.axis-label {
  fill: var(--text-dim);
  font-size: 12px;
  font-family: 'Space Mono', monospace;
}

.phase-label {
  font-size: 11px;
  font-family: 'Space Mono', monospace;
  transition: fill 0.2s;
}

.dip-label {
  fill: var(--accent-red);
  font-size: 14px;
  font-weight: bold;
  font-family: 'Space Mono', monospace;
}

.dip-desc {
  fill: var(--text-dim);
  font-size: 10px;
  font-family: 'Space Mono', monospace;
}

/* Phase Track */
.phase-track {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 1rem;
  margin: 1rem 0;
}

.track-line {
  position: absolute;
  top: 50%;
  left: 2rem;
  right: 2rem;
  height: 2px;
  background: var(--border);
  transform: translateY(-50%);
  z-index: 0;
}

.phase-dot {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
}

.phase-dot.active {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--bg);
  transform: scale(1.2);
}

.phase-dot:hover:not(.active) {
  border-color: var(--accent-cyan);
  transform: scale(1.1);
}

.phase-name {
  position: absolute;
  top: 100%;
  margin-top: 0.5rem;
  font-size: 0.75rem;
  font-family: 'Space Mono', monospace;
  white-space: nowrap;
  color: var(--text-dim);
}

.phase-dot.active .phase-name {
  color: var(--accent);
}

/* Phase Details */
.phase-details {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1rem 0;
}

.phase-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  color: var(--accent-cyan);
}

.phase-header h4 {
  margin: 0;
  font-size: 1.1rem;
}

.characteristics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
  padding: 1rem;
  background: var(--bg);
  border-radius: 4px;
}

.char-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
}

.char-label {
  color: var(--text-dim);
  font-family: 'Space Mono', monospace;
}

.char-value {
  font-weight: 600;
  font-family: 'Space Mono', monospace;
}

.char-value.high {
  color: var(--accent);
}

.char-value.medium {
  color: var(--accent-yellow);
}

.char-value.low {
  color: var(--accent-red);
}

/* Patterns */
.patterns {
  margin-top: 1.5rem;
  padding: 1rem;
  background: var(--bg);
  border-radius: 4px;
}

.patterns h4 {
  margin: 0 0 1rem 0;
  font-size: 0.95rem;
  color: var(--text-dim);
}

.pattern-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.pattern-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* Best Practices */
.best-config {
  margin-top: 1.5rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, var(--bg-card), transparent);
  border: 1px solid var(--accent);
  border-radius: 8px;
}

.best-config h4 {
  margin: 0 0 1rem 0;
  color: var(--accent);
}

.best-practices {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  animation: slideIn 0.3s ease-out;
}

.practice-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.75rem;
  background: var(--bg);
  border-left: 3px solid var(--accent);
  border-radius: 4px;
  color: var(--text-secondary);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile */
@media (max-width: 768px) {
  .phase-track {
    flex-wrap: wrap;
    gap: 1rem;
  }

  .track-line {
    display: none;
  }

  .phase-dot {
    position: static;
  }

  .characteristics {
    grid-template-columns: 1fr;
  }
}
</style>