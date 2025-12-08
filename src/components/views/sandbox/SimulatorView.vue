<template>
  <section class="view simulator-view">
    <div class="view-content">
      <h3 class="section-title">Run Simulation</h3>

      <div class="simulator-container">
        <div class="controls-panel">
          <h4>Simulation Controls</h4>

          <div class="control-group">
            <label>Governance Model</label>
            <select v-model="governance">
              <option value="dictator">Benevolent Dictator</option>
              <option value="board">Board of Directors</option>
              <option value="consensus">Full Consensus</option>
              <option value="democracy">Direct Democracy</option>
              <option value="anarchy">No Structure</option>
            </select>
          </div>

          <div class="control-group">
            <label>Starting Resources</label>
            <input type="range" v-model="resources" min="10" max="100" />
            <span>${{ resources }}k</span>
          </div>

          <div class="control-group">
            <label>External Pressure</label>
            <input type="range" v-model="pressure" min="0" max="100" />
            <span>{{ pressure }}%</span>
          </div>

          <button class="run-btn" @click="runSimulation" :disabled="running">
            <Icon :name="running ? 'loader' : 'play'" :size="20" />
            <span>{{ running ? 'Running...' : 'Run Simulation' }}</span>
          </button>
        </div>

        <div class="results-panel">
          <h4>Simulation Results</h4>

          <div class="timeline" v-if="events.length > 0">
            <div v-for="(event, i) in events" :key="i" class="event">
              <div class="event-time">Month {{ event.month }}</div>
              <div class="event-content" :class="event.type">
                <Icon :name="event.icon" :size="16" />
                <span>{{ event.message }}</span>
              </div>
            </div>
          </div>

          <div class="final-stats" v-if="simulationComplete">
            <div class="stat">
              <span class="stat-label">Survival Time</span>
              <span class="stat-value">{{ survivalMonths }} months</span>
            </div>
            <div class="stat">
              <span class="stat-label">Peak Members</span>
              <span class="stat-value">{{ peakMembers }}</span>
            </div>
            <div class="stat">
              <span class="stat-label">Final State</span>
              <span class="stat-value" :class="finalState">{{ finalState }}</span>
            </div>
          </div>

          <div class="placeholder" v-if="events.length === 0">
            Configure settings and run simulation to see results
          </div>
        </div>
      </div>

      <div class="insights-box" v-if="simulationComplete">
        <Icon name="lightbulb" :size="20" />
        <div>
          <h4>Key Insights</h4>
          <p>{{ insights }}</p>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>View lessons</span>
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

const governance = ref('democracy')
const resources = ref(50)
const pressure = ref(30)
const running = ref(false)
const simulationComplete = ref(false)
const events = ref<Array<{
  month: number
  type: string
  icon: string
  message: string
}>>([])

const survivalMonths = ref(0)
const peakMembers = ref(0)
const finalState = ref('')

const runSimulation = () => {
  running.value = true
  events.value = []
  simulationComplete.value = false

  let month = 0
  let members = 20
  let energy = 80
  let conflicts = 0
  peakMembers.value = members

  const addEvent = (type: string, icon: string, message: string) => {
    events.value.push({ month, type, icon, message })
  }

  const interval = setInterval(() => {
    month++

    // Governance effects
    switch(governance.value) {
      case 'dictator':
        if (Math.random() < 0.1) {
          addEvent('warning', 'alert-triangle', 'Founder showing signs of burnout')
          energy -= 20
        }
        break
      case 'consensus':
        if (Math.random() < 0.2) {
          addEvent('warning', 'message-square', 'Decision paralysis - nothing getting done')
          energy -= 10
        }
        break
      case 'democracy':
        if (Math.random() < 0.15) {
          addEvent('info', 'users', 'Successful vote on new project')
          members += 2
        }
        break
    }

    // Resource effects
    if (resources.value < 30 && Math.random() < 0.3) {
      addEvent('danger', 'dollar-sign', 'Financial crisis - can\'t pay rent')
      members -= 5
    }

    // Pressure effects
    if (pressure.value > 50 && Math.random() < pressure.value / 200) {
      addEvent('warning', 'zap', 'External pressure causing internal conflicts')
      conflicts++
    }

    // Random events
    if (Math.random() < 0.1) {
      addEvent('success', 'star', 'New talented member joins')
      members += 3
      energy += 10
    }

    if (Math.random() < 0.08) {
      addEvent('danger', 'user-x', 'Key member burns out and leaves')
      members -= 2
      energy -= 15
    }

    // Update peaks
    if (members > peakMembers.value) peakMembers.value = members

    // Check failure conditions
    if (members <= 5) {
      addEvent('danger', 'x-circle', 'Too few members - space closes')
      finalState.value = 'failed'
      clearInterval(interval)
      survivalMonths.value = month
      running.value = false
      simulationComplete.value = true
    } else if (energy <= 0) {
      addEvent('danger', 'battery', 'Community energy depleted - slow death')
      finalState.value = 'faded'
      clearInterval(interval)
      survivalMonths.value = month
      running.value = false
      simulationComplete.value = true
    } else if (month >= 60) {
      addEvent('success', 'award', 'Thriving after 5 years!')
      finalState.value = 'thriving'
      clearInterval(interval)
      survivalMonths.value = month
      running.value = false
      simulationComplete.value = true
    }

    // Natural decay
    energy -= 2
    if (conflicts > 3) members -= 1
  }, 500)
}

const insights = computed(() => {
  if (finalState.value === 'failed') {
    return 'The community collapsed due to insufficient membership. Consider better recruitment and retention strategies.'
  }
  if (finalState.value === 'faded') {
    return 'Burnout killed the community. Energy management and volunteer rotation are critical.'
  }
  if (finalState.value === 'thriving') {
    return 'Success! The combination of governance, resources, and community management worked well.'
  }
  return ''
})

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
  max-width: 900px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 32px;
}

.simulator-container {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 24px;
  margin-bottom: 32px;
}

.controls-panel, .results-panel {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 24px;
}

.controls-panel h4, .results-panel h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent-orange);
  margin: 0 0 20px 0;
}

.control-group {
  margin-bottom: 20px;
}

.control-group label {
  display: block;
  font-size: 0.9rem;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.control-group select {
  width: 100%;
  padding: 8px;
  background: var(--bg-elevated);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 4px;
  font-family: 'Space Mono', monospace;
}

.control-group input[type="range"] {
  width: 70%;
  margin-right: 12px;
}

.control-group span {
  font-family: 'Space Mono', monospace;
  color: var(--accent);
}

.run-btn {
  width: 100%;
  font-family: 'Space Mono', monospace;
  background: var(--accent);
  color: var(--bg);
  border: none;
  padding: 12px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 6px;
}

.run-btn:hover:not(:disabled) {
  background: var(--accent-orange);
}

.run-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.timeline {
  max-height: 300px;
  overflow-y: auto;
  padding-right: 8px;
}

.event {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  animation: slideIn 0.3s ease-out;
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

.event-time {
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  color: var(--text-dim);
  min-width: 60px;
}

.event-content {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.9rem;
}

.event-content.success {
  background: rgba(0, 212, 170, 0.1);
  color: var(--accent);
}

.event-content.warning {
  background: rgba(255, 217, 61, 0.1);
  color: var(--accent-orange);
}

.event-content.danger {
  background: rgba(239, 71, 111, 0.1);
  color: var(--accent-red);
}

.event-content.info {
  background: var(--bg-elevated);
  color: var(--text);
}

.final-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.stat {
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 0.8rem;
  color: var(--text-dim);
  margin-bottom: 4px;
}

.stat-value {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent);
}

.stat-value.failed {
  color: var(--accent-red);
}

.stat-value.faded {
  color: var(--accent-orange);
}

.stat-value.thriving {
  color: var(--accent);
}

.placeholder {
  text-align: center;
  color: var(--text-dim);
  padding: 40px;
  font-style: italic;
}

.insights-box {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
  display: flex;
  gap: 16px;
}

.insights-box h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent);
  margin: 0 0 8px 0;
}

.insights-box p {
  margin: 0;
  line-height: 1.5;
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

@media (max-width: 700px) {
  .simulator-container {
    grid-template-columns: 1fr;
  }
}
</style>