<template>
  <div class="chapter">
    <div class="chapter-header mb-4">
      <span class="chapter-number">Chapter 2</span>
      <h2 class="chapter-title">The Archetypes</h2>
    </div>

    <div class="prose mb-6">
      <p class="text-sm md:text-base">
        Every hackerspace develops its own culture, but certain <span class="highlight">member types</span>
        appear again and again. Understanding these archetypes helps predict how a community will evolve.
      </p>
    </div>

    <!-- Mobile-optimized archetype cards -->
    <div class="archetype-grid">
      <button
        v-for="archetype in archetypes"
        :key="archetype.type"
        class="archetype-card"
        @click="selectArchetype(archetype)"
        :class="{ active: selectedArchetype?.type === archetype.type }"
      >
        <component :is="archetype.icon" class="w-8 h-8 md:w-10 md:h-10 mx-auto mb-1" />
        <div class="archetype-name">{{ archetype.name }}</div>
        <div class="archetype-desc">{{ archetype.shortDesc }}</div>
      </button>
    </div>

    <!-- Selected archetype details -->
    <transition name="fade">
      <div v-if="selectedArchetype" class="archetype-details">
        <div class="flex items-center gap-3 mb-3">
          <component :is="selectedArchetype.icon" class="w-10 h-10" :style="{color: selectedArchetype.color}" />
          <h3 class="text-lg font-bold">{{ selectedArchetype.name }}</h3>
        </div>

        <div class="detail-sections">
          <div class="detail-item">
            <h4>Traits</h4>
            <p>{{ selectedArchetype.traits }}</p>
          </div>
          <div class="detail-item">
            <h4>In Do-ocracy</h4>
            <p>{{ selectedArchetype.doocracy }}</p>
          </div>
          <div class="detail-item">
            <h4>Risk</h4>
            <p>{{ selectedArchetype.risk }}</p>
          </div>
          <div class="detail-item">
            <h4>Advice</h4>
            <p>{{ selectedArchetype.advice }}</p>
          </div>
        </div>
      </div>
    </transition>

    <p class="text-sm text-gray-400 my-4">
      Tap each archetype to learn more. Then use the simulation below to see how different mixes affect a hackerspace.
    </p>

    <!-- Interactive Simulation -->
    <div class="sim-container">
      <div class="sim-title">
        <BeakerIcon class="w-4 h-4 inline mr-1" />
        Community Mix Simulator
      </div>

      <!-- Controls -->
      <div class="sim-controls">
        <div v-for="type in memberTypes" :key="type" class="control-item">
          <div class="control-header">
            <component :is="archetypesMap[type].icon" class="w-4 h-4" />
            <span class="control-label">{{ archetypesMap[type].shortName }}</span>
            <span class="control-value">{{ memberCounts[type] }}</span>
          </div>
          <input
            type="range"
            v-model="memberCounts[type]"
            min="0"
            :max="type === 'drama' ? 3 : 10"
            @input="updateMix"
            class="slider"
          />
        </div>
      </div>

      <!-- Visualization Canvas -->
      <div class="visualization-container">
        <canvas ref="mixCanvas" class="visualization-canvas"></canvas>
      </div>

      <!-- Stats Display -->
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-bar">
            <div class="stat-fill" :style="{width: stats.productivity + '%', background: productivityColor}"></div>
          </div>
          <div class="stat-label">Productivity</div>
        </div>
        <div class="stat-item">
          <div class="stat-bar">
            <div class="stat-fill" :style="{width: conflictLevel + '%', background: conflictColor}"></div>
          </div>
          <div class="stat-label">Conflict</div>
        </div>
        <div class="stat-item">
          <div class="stat-bar">
            <div class="stat-fill" :style="{width: sustainabilityLevel + '%', background: sustainabilityColor}"></div>
          </div>
          <div class="stat-label">Sustainability</div>
        </div>
      </div>

      <!-- Dynamic Insight -->
      <div class="insight-box">
        <InformationCircleIcon class="w-4 h-4 inline mr-1 text-yellow-400" />
        <span class="font-bold">Finding:</span> {{ currentInsight }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  WrenchScrewdriverIcon,
  ChatBubbleLeftRightIcon,
  EyeIcon,
  StarIcon,
  SparklesIcon,
  FireIcon,
  BeakerIcon,
  InformationCircleIcon
} from '@heroicons/vue/24/solid'

interface Archetype {
  type: string
  name: string
  shortName: string
  icon: any
  shortDesc: string
  traits: string
  doocracy: string
  risk: string
  advice: string
  color: string
}

const archetypes: Archetype[] = [
  {
    type: 'builder',
    name: 'THE BUILDER',
    shortName: 'Builders',
    icon: WrenchScrewdriverIcon,
    shortDesc: 'Does work. Ships projects.',
    traits: 'Action-oriented. Fixes broken things without being asked. Gets things done.',
    doocracy: 'Gains authority naturally by doing work. The backbone of any functioning hackerspace.',
    risk: 'Burns out from carrying too much. May become resentful if work isn\'t acknowledged.',
    advice: 'Recognize and appreciate builders publicly. Create pathways for them to mentor others.',
    color: '#00d4aa'
  },
  {
    type: 'talker',
    name: 'THE TALKER',
    shortName: 'Talkers',
    icon: ChatBubbleLeftRightIcon,
    shortDesc: 'Opinions on everything.',
    traits: 'Attends every meeting. Has opinions on everything. Speaks confidently.',
    doocracy: 'In pure do-ocracy, has little power. In consensus systems, can block indefinitely.',
    risk: 'Creates bikeshedding—endless debate on trivial matters while big issues languish.',
    advice: 'Redirect energy toward facilitation roles. Set time limits on discussion.',
    color: '#9d4edd'
  },
  {
    type: 'lurker',
    name: 'THE LURKER',
    shortName: 'Lurkers',
    icon: EyeIcon,
    shortDesc: 'Pays dues. Shows up sometimes.',
    traits: 'Pays dues reliably. Shows up occasionally. Uses equipment but doesn\'t volunteer.',
    doocracy: 'Neither helps nor hurts productivity. Provides financial stability through dues.',
    risk: 'Too many lurkers dilutes culture and accountability.',
    advice: 'Some lurkers are fine. Engage them with low-commitment asks.',
    color: '#888888'
  },
  {
    type: 'founder',
    name: 'THE FOUNDER',
    shortName: 'Founders',
    icon: StarIcon,
    shortDesc: 'Built this place.',
    traits: 'Built this place. Remembers how things were. Carries institutional memory.',
    doocracy: 'Had legitimate authority through action. May struggle when others take over.',
    risk: 'Can become blockers if stuck in the past. Founder\'s syndrome kills growth.',
    advice: 'Honor their contributions while creating space for evolution.',
    color: '#ffd166'
  },
  {
    type: 'newbie',
    name: 'THE NEWBIE',
    shortName: 'Newbies',
    icon: SparklesIcon,
    shortDesc: 'Excited and eager.',
    traits: 'Excited about the space. Eager to contribute. Fresh perspective.',
    doocracy: 'Has to earn trust before gaining authority. May feel excluded from cliques.',
    risk: 'Vulnerable to missing stairs. May leave if not welcomed.',
    advice: 'Deliberate onboarding matters. Pair with mentors.',
    color: '#66d9ef'
  },
  {
    type: 'drama',
    name: 'THE DRAMA',
    shortName: 'Drama',
    icon: FireIcon,
    shortDesc: 'Creates conflict.',
    traits: 'Creates conflict. May be brilliant but toxic. Tests boundaries.',
    doocracy: 'May do impressive work but damages trust and drives away others.',
    risk: 'One bad actor can destroy a community. Others leave rather than deal with them.',
    advice: 'Clear code of conduct with actual enforcement. Address early.',
    color: '#ef476f'
  }
]

const archetypesMap = Object.fromEntries(archetypes.map(a => [a.type, a]))
const memberTypes = ['builder', 'talker', 'lurker', 'drama'] as const

const selectedArchetype = ref<Archetype | null>(null)
const mixCanvas = ref<HTMLCanvasElement>()

const memberCounts = ref({
  builder: 3,
  talker: 2,
  lurker: 4,
  drama: 0
})

const stats = ref({
  productivity: 65,
  conflict: 'Low',
  sustainability: 'Good',
  culture: 'Healthy'
})

// Convert text values to percentages for bars
const conflictLevel = computed(() => {
  return stats.value.conflict === 'High' ? 80 : stats.value.conflict === 'Medium' ? 50 : 20
})

const sustainabilityLevel = computed(() => {
  return stats.value.sustainability === 'Good' ? 80 :
         stats.value.sustainability === 'Okay' ? 50 :
         stats.value.sustainability === 'Poor' ? 30 : 10
})

const currentInsight = computed(() => {
  const total = Object.values(memberCounts.value).reduce((a, b) => a + b, 0)
  if (total === 0) return 'Add members to see how they interact.'

  const builderRatio = memberCounts.value.builder / total
  const talkerRatio = memberCounts.value.talker / total
  const dramaCount = memberCounts.value.drama

  if (dramaCount > 1) return 'Multiple drama members will tear the community apart.'
  if (dramaCount === 1 && total < 10) return 'One toxic member in a small group poisons everything.'
  if (talkerRatio > 0.5) return 'Too many talkers = endless meetings, no progress.'
  if (builderRatio > 0.5) return 'High builder ratio = productive but watch for burnout.'
  if (memberCounts.value.lurker > total * 0.6) return 'Too many lurkers dilute accountability.'
  return 'Balanced mix creates healthy dynamics.'
})

const productivityColor = computed(() =>
  stats.value.productivity > 70 ? '#10b981' :
  stats.value.productivity > 40 ? '#f59e0b' : '#ef4444'
)

const conflictColor = computed(() =>
  stats.value.conflict === 'Low' ? '#10b981' :
  stats.value.conflict === 'Medium' ? '#f59e0b' : '#ef4444'
)

const sustainabilityColor = computed(() =>
  stats.value.sustainability === 'Good' ? '#10b981' :
  stats.value.sustainability === 'Okay' ? '#f59e0b' : '#ef4444'
)

const selectArchetype = (archetype: Archetype) => {
  selectedArchetype.value = selectedArchetype.value?.type === archetype.type ? null : archetype
}

const updateMix = () => {
  const total = Object.values(memberCounts.value).reduce((a, b) => a + b, 0)
  if (total === 0) {
    stats.value = { productivity: 0, conflict: 'None', sustainability: 'Dead', culture: 'Empty' }
    drawVisualization()
    return
  }

  const builderRatio = memberCounts.value.builder / total
  const talkerRatio = memberCounts.value.talker / total
  const dramaRatio = memberCounts.value.drama / total

  // Calculate productivity
  stats.value.productivity = Math.max(0, Math.min(100,
    Math.round(builderRatio * 100 - dramaRatio * 80 - Math.max(0, talkerRatio - 0.3) * 40)
  ))

  // Calculate conflict
  if (dramaRatio > 0.15) stats.value.conflict = 'High'
  else if (dramaRatio > 0.05 || talkerRatio > 0.4) stats.value.conflict = 'Medium'
  else stats.value.conflict = 'Low'

  // Calculate sustainability
  if (memberCounts.value.builder < 2) stats.value.sustainability = 'Critical'
  else if (builderRatio < 0.2) stats.value.sustainability = 'Poor'
  else if (builderRatio > 0.3) stats.value.sustainability = 'Good'
  else stats.value.sustainability = 'Okay'

  // Calculate culture
  if (dramaRatio > 0.1) stats.value.culture = 'Toxic'
  else if (talkerRatio > builderRatio && talkerRatio > 0.3) stats.value.culture = 'Talky'
  else if (builderRatio > 0.4) stats.value.culture = 'Builder'
  else stats.value.culture = 'Healthy'

  drawVisualization()
}

const drawVisualization = () => {
  if (!mixCanvas.value) return
  const ctx = mixCanvas.value.getContext('2d')!
  const width = mixCanvas.value.width
  const height = mixCanvas.value.height

  // Clear canvas
  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, width, height)

  // Create member array
  const members = []
  for (const [type, count] of Object.entries(memberCounts.value)) {
    for (let i = 0; i < count; i++) {
      members.push(archetypesMap[type])
    }
  }

  if (members.length === 0) return

  // Draw members in a grid
  const cols = Math.ceil(Math.sqrt(members.length * 1.5))
  const rows = Math.ceil(members.length / cols)
  const cellWidth = width / cols
  const cellHeight = height / rows

  members.forEach((member, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    const x = col * cellWidth + cellWidth / 2
    const y = row * cellHeight + cellHeight / 2

    // Draw circle
    ctx.beginPath()
    ctx.arc(x, y, Math.min(cellWidth, cellHeight) * 0.3, 0, Math.PI * 2)
    ctx.fillStyle = member.color
    ctx.fill()

    // Add glow effect
    ctx.shadowColor = member.color
    ctx.shadowBlur = 10
    ctx.fill()
    ctx.shadowBlur = 0
  })
}

onMounted(() => {
  if (mixCanvas.value) {
    // Set canvas size
    const rect = mixCanvas.value.parentElement?.getBoundingClientRect()
    if (rect) {
      mixCanvas.value.width = rect.width
      mixCanvas.value.height = 150
    }
    updateMix()
  }
})
</script>

<style scoped>
.chapter {
  @apply max-w-full overflow-hidden;
}

.chapter-header {
  @apply space-y-1;
}

.chapter-number {
  @apply font-mono text-xs text-orange-400 uppercase tracking-wider;
}

.chapter-title {
  @apply text-2xl md:text-3xl font-bold text-cyan-400;
}

.highlight {
  @apply text-orange-400 font-semibold;
}

.archetype-grid {
  @apply grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 mb-4;
}

.archetype-card {
  @apply bg-dark-700 p-3 md:p-4 rounded-lg border-2 border-transparent;
  @apply transition-all hover:border-cyan-400/50 hover:bg-dark-600;
  @apply text-center cursor-pointer;
}

.archetype-card.active {
  @apply border-cyan-400 bg-dark-600;
}

.archetype-name {
  @apply font-mono text-xs md:text-sm text-cyan-400 mb-1;
}

.archetype-desc {
  @apply text-xs text-gray-400 leading-tight;
}

.archetype-details {
  @apply bg-dark-700/50 p-4 rounded-lg mb-4;
}

.detail-sections {
  @apply space-y-3;
}

.detail-item h4 {
  @apply font-bold text-xs text-orange-400 uppercase tracking-wide mb-1;
}

.detail-item p {
  @apply text-xs md:text-sm text-gray-300 leading-relaxed;
}

.sim-container {
  @apply bg-dark-800 border border-gray-700 rounded-lg p-4;
}

.sim-title {
  @apply font-mono text-xs md:text-sm text-cyan-400 uppercase tracking-wide mb-3;
  @apply flex items-center;
}

.sim-controls {
  @apply space-y-3 mb-4;
}

.control-item {
  @apply space-y-1;
}

.control-header {
  @apply flex items-center gap-2 text-xs;
}

.control-label {
  @apply flex-1 text-gray-400;
}

.control-value {
  @apply font-mono text-cyan-400;
}

.slider {
  @apply w-full h-1 bg-dark-900 rounded-full appearance-none cursor-pointer;
}

.slider::-webkit-slider-thumb {
  @apply appearance-none w-3 h-3 bg-orange-500 rounded-full cursor-pointer;
  @apply hover:bg-cyan-400 transition-colors;
}

.visualization-container {
  @apply bg-dark-900 rounded-lg overflow-hidden mb-4;
}

.visualization-canvas {
  @apply w-full h-32 md:h-40;
}

.stats-grid {
  @apply space-y-2 mb-4;
}

.stat-item {
  @apply space-y-1;
}

.stat-bar {
  @apply h-2 bg-dark-900 rounded-full overflow-hidden;
}

.stat-fill {
  @apply h-full transition-all duration-500;
}

.stat-label {
  @apply text-xs text-gray-500;
}

.insight-box {
  @apply bg-dark-700/50 p-3 rounded text-xs md:text-sm text-gray-300;
  @apply flex items-start gap-1;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>