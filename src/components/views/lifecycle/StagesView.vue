<template>
  <section class="view stages-view">
    <div class="view-content">
      <h3 class="section-title">Lifecycle Stages</h3>

      <div class="stages-timeline">
        <div
          v-for="(stage, i) in stages"
          :key="i"
          class="stage-card"
          @click="selectStage(i)"
          :class="{ active: selectedStage === i }"
        >
          <div class="stage-header">
            <div class="stage-icon">
              <Icon :name="stage.icon" :size="24" />
            </div>
            <div class="stage-meta">
              <h4>{{ stage.name }}</h4>
              <span class="stage-duration">{{ stage.duration }}</span>
            </div>
          </div>

          <div class="stage-metrics">
            <div class="metric">
              <span class="metric-label">Energy</span>
              <div class="metric-bar">
                <div class="metric-fill energy" :style="{ width: stage.energy + '%' }"></div>
              </div>
            </div>
            <div class="metric">
              <span class="metric-label">Growth</span>
              <div class="metric-bar">
                <div class="metric-fill growth" :style="{ width: stage.growth + '%' }"></div>
              </div>
            </div>
            <div class="metric">
              <span class="metric-label">Risk</span>
              <div class="metric-bar">
                <div class="metric-fill risk" :style="{ width: stage.risk + '%' }"></div>
              </div>
            </div>
          </div>

          <transition name="expand">
            <div class="stage-details" v-if="selectedStage === i">
              <p class="stage-desc">{{ stage.description }}</p>
              <div class="stage-signs">
                <strong>Signs you're here:</strong>
                <ul>
                  <li v-for="sign in stage.signs" :key="sign">{{ sign }}</li>
                </ul>
              </div>
              <div class="stage-needs">
                <strong>What you need:</strong>
                <p>{{ stage.needs }}</p>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Critical transitions</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const selectedStage = ref<number | null>(null)

const stages = [
  {
    name: 'Inception',
    icon: 'zap',
    duration: '0-3 months',
    energy: 100,
    growth: 80,
    risk: 90,
    description: 'A small group of dreamers meet in someone\'s garage or a coffee shop.',
    signs: [
      'Endless exciting conversations about possibilities',
      'Everyone knows everyone',
      'More ideas than resources'
    ],
    needs: 'A clear shared vision and commitment to action'
  },
  {
    name: 'Formation',
    icon: 'wrench',
    duration: '3-12 months',
    energy: 90,
    growth: 90,
    risk: 70,
    description: 'Finding a space, gathering tools, establishing basic operations.',
    signs: [
      'First real workspace acquired',
      'Core group solidifies',
      'Basic rules and processes emerge'
    ],
    needs: 'Legal structure, insurance, and sustainable funding model'
  },
  {
    name: 'Growth',
    icon: 'trending-up',
    duration: '1-3 years',
    energy: 80,
    growth: 100,
    risk: 50,
    description: 'Rapid expansion of membership, projects, and capabilities.',
    signs: [
      'New faces every week',
      'Space feels crowded',
      'First major conflicts arise'
    ],
    needs: 'Scalable systems and clear governance'
  },
  {
    name: 'Maturity',
    icon: 'award',
    duration: '3-7 years',
    energy: 60,
    growth: 40,
    risk: 40,
    description: 'Stable operations, established culture, predictable patterns.',
    signs: [
      'Processes run smoothly',
      'Known in the community',
      'Some founders have left'
    ],
    needs: 'Innovation to prevent stagnation'
  },
  {
    name: 'Decline or Renewal',
    icon: 'refresh-cw',
    duration: '5+ years',
    energy: 30,
    growth: 20,
    risk: 80,
    description: 'Critical crossroads: reinvent or slowly fade away.',
    signs: [
      'Same faces, fewer of them',
      'Equipment aging, enthusiasm waning',
      'Nostalgia for "the old days"'
    ],
    needs: 'Fresh blood, new vision, or graceful closure'
  }
]

const selectStage = (index: number) => {
  selectedStage.value = selectedStage.value === index ? null : index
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

.stages-timeline {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.stage-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.stage-card:hover {
  border-color: var(--accent);
  transform: translateX(4px);
}

.stage-card.active {
  border-color: var(--accent-orange);
  background: var(--bg-elevated);
}

.stage-header {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.stage-icon {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
}

.stage-meta h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent-orange);
  margin: 0 0 4px 0;
}

.stage-duration {
  font-size: 0.9rem;
  color: var(--text-dim);
}

.stage-metrics {
  display: grid;
  gap: 8px;
  margin-bottom: 16px;
}

.metric {
  display: flex;
  align-items: center;
  gap: 12px;
}

.metric-label {
  font-size: 0.8rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  min-width: 60px;
}

.metric-bar {
  flex: 1;
  height: 6px;
  background: var(--bg-elevated);
  border-radius: 3px;
  overflow: hidden;
}

.metric-fill {
  height: 100%;
  transition: width 0.5s ease-out;
}

.metric-fill.energy {
  background: linear-gradient(90deg, var(--accent), var(--accent-orange));
}

.metric-fill.growth {
  background: linear-gradient(90deg, var(--accent-orange), #ffd93d);
}

.metric-fill.risk {
  background: linear-gradient(90deg, #ffd93d, var(--accent-red));
}

.stage-details {
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.stage-desc {
  color: var(--text);
  line-height: 1.6;
  margin-bottom: 16px;
  font-style: italic;
}

.stage-signs, .stage-needs {
  margin-bottom: 16px;
}

.stage-signs strong, .stage-needs strong {
  color: var(--accent);
  display: block;
  margin-bottom: 8px;
}

.stage-signs ul {
  margin: 0;
  padding-left: 20px;
}

.stage-signs li {
  margin: 4px 0;
  color: var(--text-dim);
}

.stage-needs p {
  margin: 0;
  color: var(--text-dim);
}

.expand-enter-active, .expand-leave-active {
  transition: all 0.3s ease;
}

.expand-enter-from, .expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to, .expand-leave-from {
  max-height: 400px;
  opacity: 1;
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