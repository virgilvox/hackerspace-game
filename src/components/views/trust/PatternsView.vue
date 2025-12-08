<template>
  <section class="view patterns-view">
    <div class="view-content">
      <h3 class="section-title">Trust Patterns</h3>

      <div class="patterns-grid">
        <div
          v-for="(pattern, i) in patterns"
          :key="pattern.name"
          class="pattern-card"
          :class="{ active: selectedPattern === pattern.name }"
          @click="selectPattern(pattern.name)"
        >
          <div class="pattern-visual">
            <svg viewBox="0 0 100 100">
              <component :is="pattern.visual" />
            </svg>
          </div>
          <h4>{{ pattern.name }}</h4>
          <p class="pattern-desc">{{ pattern.desc }}</p>

          <transition name="expand">
            <div class="pattern-detail" v-if="selectedPattern === pattern.name">
              <div class="detail-item" v-for="detail in pattern.details" :key="detail">
                <Icon name="arrow-right" :size="14" />
                <span>{{ detail }}</span>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <div class="insight-box">
        <Icon name="zap" :size="20" />
        <p>
          <strong>Key Insight:</strong> Trust patterns shape community behavior.
          Cascades build momentum, cliques create exclusion, and barriers protect but isolate.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Building trust</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, h } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const selectedPattern = ref<string | null>(null)

// SVG components for each pattern
const CascadeVisual = () => h('g', [
  h('circle', { cx: 30, cy: 30, r: 8, fill: 'var(--accent)' }),
  h('circle', { cx: 50, cy: 40, r: 8, fill: 'var(--accent)' }),
  h('circle', { cx: 70, cy: 50, r: 8, fill: 'var(--accent)' }),
  h('circle', { cx: 40, cy: 60, r: 8, fill: 'var(--accent)' }),
  h('circle', { cx: 60, cy: 70, r: 8, fill: 'var(--accent)' }),
  h('path', {
    d: 'M30 30 L50 40 L70 50 M50 40 L40 60 L60 70',
    stroke: 'var(--accent)',
    'stroke-width': 2,
    fill: 'none'
  })
])

const CliqueVisual = () => h('g', [
  // Inner clique
  h('circle', { cx: 40, cy: 40, r: 8, fill: 'var(--accent-orange)' }),
  h('circle', { cx: 60, cy: 40, r: 8, fill: 'var(--accent-orange)' }),
  h('circle', { cx: 50, cy: 55, r: 8, fill: 'var(--accent-orange)' }),
  h('path', {
    d: 'M40 40 L60 40 L50 55 Z',
    stroke: 'var(--accent-orange)',
    'stroke-width': 2,
    fill: 'none'
  }),
  // Outer nodes
  h('circle', { cx: 20, cy: 30, r: 6, fill: 'var(--border)', opacity: 0.5 }),
  h('circle', { cx: 80, cy: 30, r: 6, fill: 'var(--border)', opacity: 0.5 }),
  h('circle', { cx: 30, cy: 70, r: 6, fill: 'var(--border)', opacity: 0.5 }),
  h('circle', { cx: 70, cy: 70, r: 6, fill: 'var(--border)', opacity: 0.5 })
])

const BarrierVisual = () => h('g', [
  // Left group
  h('circle', { cx: 25, cy: 40, r: 7, fill: 'var(--accent)' }),
  h('circle', { cx: 25, cy: 60, r: 7, fill: 'var(--accent)' }),
  h('path', {
    d: 'M25 40 L25 60',
    stroke: 'var(--accent)',
    'stroke-width': 2
  }),
  // Barrier
  h('rect', {
    x: 45,
    y: 20,
    width: 10,
    height: 60,
    fill: 'var(--accent-red)',
    opacity: 0.3
  }),
  // Right group
  h('circle', { cx: 75, cy: 40, r: 7, fill: 'var(--accent)' }),
  h('circle', { cx: 75, cy: 60, r: 7, fill: 'var(--accent)' }),
  h('path', {
    d: 'M75 40 L75 60',
    stroke: 'var(--accent)',
    'stroke-width': 2
  })
])

const patterns = [
  {
    name: 'Trust Cascades',
    desc: 'Positive actions create chain reactions',
    visual: CascadeVisual,
    details: [
      'One person helps another',
      'Recipients pay it forward',
      'Community trust grows exponentially'
    ]
  },
  {
    name: 'Trust Cliques',
    desc: 'Tight groups form, excluding others',
    visual: CliqueVisual,
    details: [
      'Inner circle trusts deeply',
      'Outsiders struggle to enter',
      'Can fragment the community'
    ]
  },
  {
    name: 'Trust Barriers',
    desc: 'Past betrayals create walls',
    visual: BarrierVisual,
    details: [
      'Groups stop interacting',
      'Parallel communities form',
      'Resources get duplicated'
    ]
  }
]

const selectPattern = (name: string) => {
  selectedPattern.value = selectedPattern.value === name ? null : name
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
  margin-bottom: 40px;
}

.patterns-grid {
  display: grid;
  gap: 20px;
  margin-bottom: 32px;
}

.pattern-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 16px;
  align-items: start;
}

.pattern-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.pattern-card.active {
  border-color: var(--accent-orange);
  background: var(--bg-elevated);
}

.pattern-visual {
  grid-column: 1;
  grid-row: 1 / 3;
}

.pattern-visual svg {
  width: 100%;
  height: 100px;
}

.pattern-card h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0;
  grid-column: 2;
}

.pattern-desc {
  grid-column: 2;
  margin: 0;
  color: var(--text-dim);
  line-height: 1.5;
}

.pattern-detail {
  grid-column: 1 / -1;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0;
  font-size: 0.9rem;
  color: var(--text);
}

.expand-enter-active, .expand-leave-active {
  transition: all 0.3s ease;
}

.expand-enter-from, .expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to, .expand-leave-from {
  max-height: 200px;
  opacity: 1;
}

.insight-box {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.insight-box p {
  margin: 0;
  line-height: 1.6;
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
  .pattern-card {
    grid-template-columns: 1fr;
  }

  .pattern-visual {
    grid-column: 1;
    grid-row: 1;
  }

  .pattern-card h4 {
    grid-column: 1;
  }

  .pattern-desc {
    grid-column: 1;
  }
}
</style>