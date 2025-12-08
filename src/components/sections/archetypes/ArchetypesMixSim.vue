<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 2B</span>
        </div>
        <h2 class="chapter-title">Community Mix</h2>
      </div>

      <div class="sim-box">
        <div class="sim-label">
          <Icon name="sliders-horizontal" :size="18" />
          <span>SIMULATION: ADJUST THE MIX</span>
        </div>

        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="wrench" :size="18" style="color: var(--accent)" />
              Builders
            </span>
            <span class="slider-value">{{ mix.builders }}</span>
          </div>
          <input
            type="range"
            v-model="mix.builders"
            min="0"
            max="10"
            @input="updateMix"
          />
        </div>

        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="message-circle" :size="18" style="color: var(--accent-purple)" />
              Talkers
            </span>
            <span class="slider-value">{{ mix.talkers }}</span>
          </div>
          <input
            type="range"
            v-model="mix.talkers"
            min="0"
            max="10"
            @input="updateMix"
          />
        </div>

        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="eye" :size="18" style="color: #666" />
              Lurkers
            </span>
            <span class="slider-value">{{ mix.lurkers }}</span>
          </div>
          <input
            type="range"
            v-model="mix.lurkers"
            min="0"
            max="10"
            @input="updateMix"
          />
        </div>

        <div class="slider-group">
          <div class="slider-label">
            <span class="label-text">
              <Icon name="flame" :size="18" style="color: var(--accent-red)" />
              Drama
            </span>
            <span class="slider-value">{{ mix.drama }}</span>
          </div>
          <input
            type="range"
            v-model="mix.drama"
            min="0"
            max="5"
            @input="updateMix"
          />
        </div>

        <div class="canvas-area" ref="canvasContainer">
          <div
            v-for="(member, i) in members"
            :key="i"
            class="member-dot"
            :class="member.type"
            :style="{
              left: member.x + 'px',
              top: member.y + 'px',
              transform: `translate(-50%, -50%) scale(${member.scale})`
            }"
          >
            <Icon :name="member.icon" :size="20" />
          </div>
        </div>

        <div class="stats">
          <div class="stat">
            <div class="stat-value">{{ stats.output }}%</div>
            <div class="stat-label">Output</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.conflict }}</div>
            <div class="stat-label">Conflict</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.sustain }}</div>
            <div class="stat-label">Sustain</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.culture }}</div>
            <div class="stat-label">Culture</div>
          </div>
        </div>

        <div class="insight-box">
          <Icon name="lightbulb" :size="18" />
          <span>
            <strong>Finding:</strong> {{ currentInsight }}
          </span>
        </div>

        <div class="controls">
          <button class="btn" @click="showOptimal">
            <Icon name="sparkles" :size="18" />
            Best Config
          </button>
          <button class="btn" @click="randomize">
            <Icon name="refresh-cw" :size="18" />
            Random
          </button>
          <button class="btn" @click="reset">
            <Icon name="rotate-ccw" :size="18" />
            Reset
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Member {
  type: string
  icon: string
  x: number
  y: number
  scale: number
  vx: number
  vy: number
}

const canvasContainer = ref<HTMLElement>()

const mix = ref({
  builders: 3,
  talkers: 2,
  lurkers: 4,
  drama: 1
})

const members = ref<Member[]>([])
let animationFrame: number | null = null

const stats = computed(() => {
  const total = mix.value.builders + mix.value.talkers +
                mix.value.lurkers + mix.value.drama

  if (total === 0) {
    return { output: 0, conflict: 'None', sustain: 'Dead', culture: 'N/A' }
  }

  const builderRatio = mix.value.builders / total
  const talkerRatio = mix.value.talkers / total
  const dramaRatio = mix.value.drama / total
  const lurkerRatio = mix.value.lurkers / total

  // Calculate output
  let output = Math.round(
    builderRatio * 100 -
    dramaRatio * 50 -
    (talkerRatio > 0.4 ? (talkerRatio - 0.4) * 50 : 0)
  )
  output = Math.max(0, Math.min(100, output))

  // Calculate conflict
  let conflict = 'Low'
  if (dramaRatio > 0.2) conflict = 'High'
  else if (dramaRatio > 0.1 || talkerRatio > 0.4) conflict = 'Medium'

  // Calculate sustainability
  let sustain = 'Good'
  if (mix.value.builders < 2) sustain = 'Critical'
  else if (builderRatio < 0.2) sustain = 'Poor'
  else if (lurkerRatio > 0.6) sustain = 'Unstable'

  // Calculate culture
  let culture = 'Healthy'
  if (dramaRatio > 0.15) culture = 'Toxic'
  else if (talkerRatio > 0.5) culture = 'Meetings'
  else if (lurkerRatio > 0.7) culture = 'Ghost Town'
  else if (builderRatio > 0.6) culture = 'Workshop'

  return { output, conflict, sustain, culture }
})

const currentInsight = computed(() => {
  const total = mix.value.builders + mix.value.talkers +
                mix.value.lurkers + mix.value.drama

  if (total === 0) return 'A hackerspace needs members to exist.'

  const builderRatio = mix.value.builders / total
  const talkerRatio = mix.value.talkers / total
  const dramaRatio = mix.value.drama / total
  const lurkerRatio = mix.value.lurkers / total

  if (dramaRatio > 0.2) {
    return 'Too much drama destroys communities. Even brilliant troublemakers drive away builders.'
  }
  if (talkerRatio > 0.5) {
    return 'Too many talkers without builders leads to endless meetings and no output.'
  }
  if (lurkerRatio > 0.6) {
    return 'Too many lurkers dilutes accountability and creates a "gym membership" syndrome.'
  }
  if (builderRatio < 0.2) {
    return 'Without enough builders, nothing gets done and the space dies.'
  }
  if (builderRatio > 0.4 && dramaRatio < 0.1) {
    return 'This is a healthy mix! Builders lead, talkers coordinate, lurkers support financially.'
  }

  return 'Balance is key. Every archetype has a role, but proportions matter.'
})

const updateMix = () => {
  generateMembers()
}

const generateMembers = () => {
  const newMembers: Member[] = []
  const types = [
    { count: mix.value.builders, type: 'builder', icon: 'wrench' },
    { count: mix.value.talkers, type: 'talker', icon: 'message-circle' },
    { count: mix.value.lurkers, type: 'lurker', icon: 'eye' },
    { count: mix.value.drama, type: 'drama', icon: 'flame' }
  ]

  const containerWidth = canvasContainer.value?.offsetWidth || 400
  const containerHeight = 200

  types.forEach(({ count, type, icon }) => {
    for (let i = 0; i < count; i++) {
      newMembers.push({
        type,
        icon,
        x: 50 + Math.random() * (containerWidth - 100),
        y: 30 + Math.random() * (containerHeight - 60),
        scale: 0.8 + Math.random() * 0.4,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
      })
    }
  })

  members.value = newMembers
}

const animateMembers = () => {
  if (!canvasContainer.value) return

  const containerWidth = canvasContainer.value.offsetWidth
  const containerHeight = 200

  members.value.forEach(member => {
    // Update position
    member.x += member.vx
    member.y += member.vy

    // Bounce off walls
    if (member.x < 30 || member.x > containerWidth - 30) {
      member.vx *= -1
      member.x = Math.max(30, Math.min(containerWidth - 30, member.x))
    }
    if (member.y < 30 || member.y > containerHeight - 30) {
      member.vy *= -1
      member.y = Math.max(30, Math.min(containerHeight - 30, member.y))
    }

    // Slight random movement
    member.vx += (Math.random() - 0.5) * 0.02
    member.vy += (Math.random() - 0.5) * 0.02

    // Limit velocity
    member.vx = Math.max(-1, Math.min(1, member.vx))
    member.vy = Math.max(-1, Math.min(1, member.vy))
  })

  animationFrame = requestAnimationFrame(animateMembers)
}

const showOptimal = () => {
  mix.value = {
    builders: 4,
    talkers: 2,
    lurkers: 3,
    drama: 1
  }
  updateMix()
}

const randomize = () => {
  mix.value = {
    builders: Math.floor(Math.random() * 8),
    talkers: Math.floor(Math.random() * 6),
    lurkers: Math.floor(Math.random() * 8),
    drama: Math.floor(Math.random() * 3)
  }
  updateMix()
}

const reset = () => {
  mix.value = {
    builders: 3,
    talkers: 2,
    lurkers: 4,
    drama: 1
  }
  updateMix()
}

onMounted(() => {
  generateMembers()
  animateMembers()
})

// Clean up animation on unmount
import { onUnmounted } from 'vue'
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

.slider-group {
  margin: 8px 0;
}

.slider-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.label-text {
  display: flex;
  align-items: center;
  gap: 8px;
}

.slider-value {
  color: var(--accent);
  font-family: 'Space Mono', monospace;
  font-weight: 600;
}

input[type="range"] {
  width: 100%;
  height: 6px;
  -webkit-appearance: none;
  background: var(--border);
  border-radius: 3px;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 22px;
  height: 22px;
  background: var(--accent-orange);
  border-radius: 50%;
  cursor: pointer;
  border: 3px solid var(--bg);
}

.canvas-area {
  background: var(--bg);
  border-radius: 6px;
  flex: 1;
  min-height: 200px;
  max-height: 280px;
  position: relative;
  overflow: hidden;
  margin: 10px 0;
}

.member-dot {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.1s;
  color: var(--bg);
}

.member-dot.builder { background: var(--accent); }
.member-dot.talker { background: var(--accent-purple); }
.member-dot.lurker { background: #555; }
.member-dot.drama { background: var(--accent-red); }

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

.insight-box {
  background: rgba(0,212,170,0.08);
  border: 1px solid rgba(0,212,170,0.25);
  border-radius: 6px;
  padding: 12px 14px;
  margin: 12px 0;
  font-size: 0.85rem;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  color: var(--text);
}

.insight-box svg {
  color: var(--accent-yellow);
  flex-shrink: 0;
  margin-top: 2px;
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

@media (max-width: 600px) {
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>