<template>
  <section class="view mixsim-view">
    <div class="view-content">
      <div class="sim-header">
        <h3 class="sim-title">Community Mix Simulator</h3>
        <p class="sim-desc">Find the balance that creates a healthy community</p>
      </div>

      <div class="sim-container">
        <div class="sliders">
          <div class="slider-group" v-for="type in memberTypes" :key="type.key">
            <div class="slider-label">
              <Icon :name="type.icon" :size="16" :style="{ color: type.color }" />
              <span>{{ type.name }}</span>
              <span class="slider-value">{{ mix[type.key] }}</span>
            </div>
            <input
              type="range"
              v-model.number="mix[type.key]"
              :min="type.min"
              :max="type.max"
              @input="updateMix"
              class="slider"
              :style="{ '--slider-color': type.color }"
            />
          </div>
        </div>

        <div class="visualization">
          <div class="member-dots">
            <div
              v-for="(member, i) in members"
              :key="i"
              class="member-dot"
              :class="member.type"
              :style="{
                left: member.x + '%',
                top: member.y + '%',
                animationDelay: member.delay + 's'
              }"
            >
              <Icon :name="member.icon" :size="14" />
            </div>
          </div>
        </div>

        <div class="metrics">
          <div class="metric" v-for="metric in metrics" :key="metric.key">
            <div class="metric-label">{{ metric.label }}</div>
            <div class="metric-bar">
              <div
                class="metric-fill"
                :style="{
                  width: metric.value + '%',
                  background: metric.color
                }"
              ></div>
            </div>
            <div class="metric-value">{{ metric.display }}</div>
          </div>
        </div>

        <transition name="fade">
          <div class="insight-box" v-if="currentInsight">
            <Icon name="lightbulb" :size="18" />
            <p>{{ currentInsight }}</p>
          </div>
        </transition>

        <div class="controls">
          <button class="sim-btn" @click="showOptimal">
            <Icon name="sparkles" :size="18" />
            <span>Optimal Mix</span>
          </button>
          <button class="sim-btn" @click="reset">
            <Icon name="rotate-ccw" :size="18" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <button class="continue-btn" v-if="foundOptimal" @click="proceed">
        <span>Continue</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const mix = ref({
  builders: 3,
  talkers: 2,
  lurkers: 4,
  drama: 1
})

const memberTypes = [
  { key: 'builders', name: 'Builders', icon: 'wrench', color: 'var(--accent)', min: 0, max: 10 },
  { key: 'talkers', name: 'Talkers', icon: 'message-circle', color: 'var(--accent-purple)', min: 0, max: 10 },
  { key: 'lurkers', name: 'Lurkers', icon: 'eye', color: '#666', min: 0, max: 10 },
  { key: 'drama', name: 'Drama', icon: 'flame', color: 'var(--accent-red)', min: 0, max: 5 }
]

const foundOptimal = ref(false)

const members = computed(() => {
  const result = []
  const types = [
    ...Array(mix.value.builders).fill({ type: 'builder', icon: 'wrench' }),
    ...Array(mix.value.talkers).fill({ type: 'talker', icon: 'message-circle' }),
    ...Array(mix.value.lurkers).fill({ type: 'lurker', icon: 'eye' }),
    ...Array(mix.value.drama).fill({ type: 'drama', icon: 'flame' })
  ]

  types.forEach((t, i) => {
    result.push({
      ...t,
      x: 10 + (Math.random() * 80),
      y: 10 + (Math.random() * 80),
      delay: Math.random() * 2
    })
  })

  return result
})

const metrics = computed(() => {
  const total = mix.value.builders + mix.value.talkers + mix.value.lurkers + mix.value.drama
  if (total === 0) return []

  const builderRatio = mix.value.builders / total
  const dramaRatio = mix.value.drama / total
  const talkerRatio = mix.value.talkers / total

  const productivity = Math.max(0, Math.min(100, builderRatio * 120 - dramaRatio * 60))
  const conflict = dramaRatio > 0.2 ? 80 : dramaRatio > 0.1 ? 40 : 10
  const sustainability = builderRatio > 0.3 ? 80 : builderRatio > 0.15 ? 50 : 20

  return [
    {
      key: 'productivity',
      label: 'Productivity',
      value: productivity,
      display: Math.round(productivity) + '%',
      color: productivity > 60 ? 'var(--accent)' : productivity > 30 ? 'var(--accent-yellow)' : 'var(--accent-red)'
    },
    {
      key: 'conflict',
      label: 'Conflict Level',
      value: conflict,
      display: conflict > 60 ? 'High' : conflict > 30 ? 'Medium' : 'Low',
      color: conflict > 60 ? 'var(--accent-red)' : conflict > 30 ? 'var(--accent-yellow)' : 'var(--accent)'
    },
    {
      key: 'sustainability',
      label: 'Sustainability',
      value: sustainability,
      display: sustainability > 60 ? 'Good' : sustainability > 30 ? 'Fair' : 'Poor',
      color: sustainability > 60 ? 'var(--accent)' : sustainability > 30 ? 'var(--accent-yellow)' : 'var(--accent-red)'
    }
  ]
})

const currentInsight = computed(() => {
  const total = mix.value.builders + mix.value.talkers + mix.value.lurkers + mix.value.drama
  if (total === 0) return 'Add some members to see the dynamics!'

  const builderRatio = mix.value.builders / total
  const dramaRatio = mix.value.drama / total
  const talkerRatio = mix.value.talkers / total
  const lurkerRatio = mix.value.lurkers / total

  if (dramaRatio > 0.15) return '⚠️ Too much drama! Even one toxic member can shift the entire culture.'
  if (builderRatio < 0.2) return '⚠️ Not enough builders! All talk, no action. The space will stagnate.'
  if (talkerRatio > builderRatio) return '⚠️ More talkers than builders leads to endless meetings and no output.'
  if (lurkerRatio > 0.5) return '⚠️ Too many lurkers dilutes accountability. Active members carry all the weight.'
  if (builderRatio > 0.3 && dramaRatio < 0.1) return '✅ Healthy mix! Builders lead, minimal drama, good balance.'

  return 'Adjust the sliders to explore different community dynamics.'
})

const updateMix = () => {
  checkIfOptimal()
}

const checkIfOptimal = () => {
  const total = mix.value.builders + mix.value.talkers + mix.value.lurkers + mix.value.drama
  if (total === 0) return

  const builderRatio = mix.value.builders / total
  const dramaRatio = mix.value.drama / total

  if (builderRatio >= 0.3 && builderRatio <= 0.5 && dramaRatio <= 0.1) {
    if (!foundOptimal.value) {
      foundOptimal.value = true
      emit('complete')
    }
  }
}

const showOptimal = () => {
  mix.value = {
    builders: 4,
    talkers: 2,
    lurkers: 3,
    drama: 0
  }
  foundOptimal.value = true
  emit('complete')
}

const reset = () => {
  mix.value = {
    builders: 3,
    talkers: 2,
    lurkers: 4,
    drama: 1
  }
}

const proceed = () => {
  emit('next')
}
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

.sim-header {
  text-align: center;
  margin-bottom: 24px;
}

.sim-title {
  font-family: 'Space Mono', monospace;
  font-size: 1.6rem;
  color: var(--accent);
  margin-bottom: 8px;
}

.sim-desc {
  color: var(--text-dim);
  font-size: 0.95rem;
}

.sim-container {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 24px;
}

.sliders {
  margin-bottom: 24px;
}

.slider-group {
  margin-bottom: 20px;
}

.slider-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 0.9rem;
}

.slider-value {
  margin-left: auto;
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  color: var(--accent);
}

.slider {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--border);
  outline: none;
  -webkit-appearance: none;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--slider-color, var(--accent));
  cursor: pointer;
}

.slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--slider-color, var(--accent));
  cursor: pointer;
  border: none;
}

.visualization {
  height: 200px;
  background: var(--bg);
  border-radius: 8px;
  margin-bottom: 24px;
  position: relative;
  overflow: hidden;
}

.member-dots {
  position: relative;
  width: 100%;
  height: 100%;
}

.member-dot {
  position: absolute;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
  animation: float 10s ease-in-out infinite;
  transition: all 0.5s;
}

.member-dot.builder { background: var(--accent); }
.member-dot.talker { background: var(--accent-purple); }
.member-dot.lurker { background: #666; }
.member-dot.drama { background: var(--accent-red); }

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  33% { transform: translate(10px, -10px); }
  66% { transform: translate(-10px, 5px); }
}

.metrics {
  margin-bottom: 24px;
}

.metric {
  margin-bottom: 16px;
}

.metric-label {
  font-size: 0.8rem;
  color: var(--text-dim);
  text-transform: uppercase;
  margin-bottom: 4px;
}

.metric-bar {
  height: 20px;
  background: var(--bg);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 4px;
}

.metric-fill {
  height: 100%;
  transition: width 0.5s ease-out;
}

.metric-value {
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  text-align: right;
}

.insight-box {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 20px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.insight-box p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
}

.controls {
  display: flex;
  gap: 12px;
}

.sim-btn {
  flex: 1;
  font-family: 'Space Mono', monospace;
  background: var(--bg-elevated);
  color: var(--text);
  border: 1px solid var(--border);
  padding: 12px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 6px;
}

.sim-btn:hover {
  background: var(--accent-orange);
  color: var(--bg);
  border-color: var(--accent-orange);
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
  margin: 24px auto 0;
  animation: slideUp 0.5s ease-out;
}

.continue-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@media (max-width: 600px) {
  .controls {
    flex-direction: column;
  }
}
</style>