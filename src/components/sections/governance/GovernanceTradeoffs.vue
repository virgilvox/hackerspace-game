<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="sliders-horizontal" :size="18" />
          <span>TRADEOFFS</span>
        </div>
        <h2 class="chapter-title">Governance Tradeoffs</h2>
      </div>

      <div class="content">
        <p>
          Every governance choice involves <span class="highlight">tradeoffs</span>.
          Understanding these helps you pick the right model for your community's
          current needs and values.
        </p>

        <div class="tradeoffs-matrix">
          <div class="axis-labels">
            <div class="y-axis">
              <span>Inclusive</span>
              <div class="axis-line"></div>
              <span>Efficient</span>
            </div>
            <div class="x-axis">
              <span>Stable</span>
              <div class="axis-line"></div>
              <span>Adaptive</span>
            </div>
          </div>

          <div class="matrix-content">
            <div
              v-for="model in matrixModels"
              :key="model.id"
              class="matrix-point"
              :style="{ top: model.y + '%', left: model.x + '%' }"
              @click="selectedPoint = model"
              :class="{ selected: selectedPoint?.id === model.id }"
            >
              <div class="point-dot"></div>
              <div class="point-label">{{ model.name }}</div>
            </div>
          </div>
        </div>

        <div class="point-detail" v-if="selectedPoint">
          <div class="detail-header">
            <Icon name="target" :size="18" />
            <span>{{ selectedPoint.name }}</span>
          </div>
          <p>{{ selectedPoint.description }}</p>
          <div class="tradeoff-explanation">
            <strong>Position Explanation:</strong> {{ selectedPoint.explanation }}
          </div>
        </div>

        <div class="key-insights">
          <div class="insight-header">
            <Icon name="lightbulb" :size="18" />
            <span>Key Governance Insights</span>
          </div>
          <div class="insights">
            <div class="insight">
              <strong>No Perfect Model</strong>
              <p>Every governance system optimizes for some things at the expense of others.</p>
            </div>
            <div class="insight">
              <strong>Context Matters</strong>
              <p>The best governance depends on your size, mission, and membership culture.</p>
            </div>
            <div class="insight">
              <strong>Evolution is Normal</strong>
              <p>Most successful spaces change governance models as they grow and mature.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface MatrixModel {
  id: string
  name: string
  x: number // 0-100, stable to adaptive
  y: number // 0-100, efficient to inclusive
  description: string
  explanation: string
}

const selectedPoint = ref<MatrixModel | null>(null)

const matrixModels: MatrixModel[] = [
  {
    id: 'consensus',
    name: 'Consensus',
    x: 25,
    y: 15,
    description: 'Highly inclusive but can be slow to adapt to changing circumstances.',
    explanation: 'High inclusion (everyone has voice), lower efficiency (slow decisions), moderate stability (resistant to change).'
  },
  {
    id: 'doocracy',
    name: 'Do-ocracy',
    x: 75,
    y: 75,
    description: 'Fast and adaptive but can exclude people without time or skills.',
    explanation: 'High efficiency (doers decide), high adaptability (quick changes), lower inclusion (excludes non-contributors).'
  },
  {
    id: 'board',
    name: 'Elected Board',
    x: 35,
    y: 40,
    description: 'Balances representation with decision-making speed through elected representatives.',
    explanation: 'Moderate inclusion (via representation), good efficiency (small deciding group), high stability (formal structure).'
  },
  {
    id: 'dictator',
    name: 'Benevolent Dictator',
    x: 60,
    y: 85,
    description: 'Very efficient but entirely dependent on one person\'s judgment and availability.',
    explanation: 'Lowest inclusion (one person decides), highest efficiency (no debate), moderate adaptability (depends on leader).'
  }
]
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
  padding-top: 8px;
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

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

p {
  margin-bottom: 16px;
  line-height: 1.7;
}

.highlight {
  color: var(--accent-orange);
  font-weight: 600;
}

.tradeoffs-matrix {
  position: relative;
  height: 300px;
  background: var(--bg-elevated);
  border-radius: 8px;
  margin: 20px 0;
  border: 1px solid var(--border);
}

.axis-labels {
  position: absolute;
  inset: 0;
}

.y-axis {
  position: absolute;
  left: -50px;
  top: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  writing-mode: vertical-rl;
  text-orientation: mixed;
}

.x-axis {
  position: absolute;
  bottom: -30px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.axis-labels span {
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.matrix-content {
  position: absolute;
  inset: 20px;
}

.matrix-point {
  position: absolute;
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 2;
}

.point-dot {
  width: 12px;
  height: 12px;
  background: var(--accent);
  border-radius: 50%;
  transition: all 0.2s;
  border: 2px solid var(--bg-elevated);
}

.point-label {
  position: absolute;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--text-dim);
  white-space: nowrap;
  background: var(--bg);
  padding: 2px 6px;
  border-radius: 4px;
  opacity: 0;
  transition: opacity 0.2s;
}

.matrix-point:hover .point-dot,
.matrix-point.selected .point-dot {
  transform: scale(1.5);
  background: var(--accent-orange);
}

.matrix-point:hover .point-label,
.matrix-point.selected .point-label {
  opacity: 1;
}

.point-detail {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 16px;
  margin: 16px 0;
  font-size: 0.88rem;
  border-left: 3px solid var(--accent);
}

.detail-header {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 8px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.tradeoff-explanation {
  margin-top: 12px;
  padding: 8px;
  background: var(--bg);
  border-radius: 4px;
  font-size: 0.85rem;
}

.tradeoff-explanation strong {
  color: var(--accent);
  font-size: 0.8rem;
}

.key-insights {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid var(--accent);
}

.insight-header {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 16px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.insights {
  display: grid;
  gap: 12px;
}

.insight {
  padding: 12px;
  background: var(--bg-elevated);
  border-radius: 6px;
}

.insight strong {
  display: block;
  color: var(--accent);
  margin-bottom: 4px;
  font-size: 0.85rem;
}

.insight p {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  line-height: 1.5;
}

@media (max-width: 600px) {
  .tradeoffs-matrix {
    height: 250px;
    margin: 40px 20px 40px 60px;
  }

  .point-label {
    font-size: 0.6rem;
  }
}
</style>
