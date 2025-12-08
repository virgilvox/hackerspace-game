<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 3B</span>
        </div>
        <h2 class="chapter-title">Task Board</h2>
      </div>

      <div class="sim-box">
        <div class="sim-label">
          <Icon name="kanban" :size="18" />
          <span>SIMULATION: DO-OCRACY IN ACTION</span>
        </div>

        <div class="explain">
          <div class="explain-title">
            <Icon name="info" :size="18" />
            <span>Legend</span>
          </div>
          <div class="legend-items">
            <span class="legend-item">
              <span class="task-indicator glamour">■</span> Glamorous (gets claimed)
            </span>
            <span class="legend-item">
              <span class="task-indicator boring">■</span> Boring (piles up)
            </span>
          </div>
        </div>

        <div class="task-columns">
          <div class="task-col">
            <div class="task-col-title">
              <Icon name="circle" :size="18" />
              <span>Todo</span>
            </div>
            <div class="task-list">
              <div
                v-for="task in todoTasks"
                :key="task.id"
                class="task"
                :class="`glamour-${task.glamour}`"
              >
                <span>{{ task.name }}</span>
                <button class="claim-btn" @click="claimTask(task)">
                  CLAIM
                </button>
              </div>
            </div>
          </div>

          <div class="task-col">
            <div class="task-col-title">
              <Icon name="loader" :size="18" />
              <span>Doing</span>
            </div>
            <div class="task-list">
              <div
                v-for="task in doingTasks"
                :key="task.id"
                class="task"
                :class="`glamour-${task.glamour}`"
              >
                <span>{{ task.name }}</span>
                <span class="task-owner">{{ task.owner }}</span>
              </div>
            </div>
          </div>

          <div class="task-col">
            <div class="task-col-title">
              <Icon name="check-circle" :size="18" />
              <span>Done</span>
            </div>
            <div class="task-list">
              <div
                v-for="task in doneTasks"
                :key="task.id"
                class="task done"
              >
                <span>{{ task.name }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="controls">
          <button class="btn" @click="simulateWeek">
            <Icon name="fast-forward" :size="18" />
            Week
          </button>
          <button class="btn" @click="addRandomTask">
            <Icon name="plus" :size="18" />
            Task
          </button>
          <button class="btn" @click="resetTasks">
            <Icon name="rotate-ccw" :size="18" />
            Reset
          </button>
        </div>

        <div class="stats">
          <div class="stat">
            <div class="stat-value">{{ stats.done }}</div>
            <div class="stat-label">Done</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.stuck }}</div>
            <div class="stat-label">Stuck</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.frustration }}</div>
            <div class="stat-label">Frustration</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.week }}</div>
            <div class="stat-label">Week</div>
          </div>
        </div>

        <div class="log">
          <div
            v-for="(entry, i) in logEntries"
            :key="i"
            class="log-entry"
            :class="entry.type"
          >
            {{ entry.text }}
          </div>
        </div>

        <div class="insight-box">
          <Icon name="lightbulb" :size="18" />
          <span>
            <strong>Key insight:</strong> Do-ocracy works when builders are present and appreciated.
            It fails when talkers block without doing, or when no one wants the "boring" tasks
            like cleaning and admin.
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Task {
  id: number
  name: string
  glamour: 'high' | 'low'
  status: 'todo' | 'doing' | 'done'
  owner?: string
  stuckWeeks?: number
}

interface LogEntry {
  text: string
  type: 'good' | 'bad' | 'warn' | 'neutral'
}

let taskIdCounter = 0
const tasks = ref<Task[]>([])
const week = ref(0)
const frustrationLevel = ref(10)
const logEntries = ref<LogEntry[]>([
  { text: 'Simulation ready...', type: 'neutral' }
])

const glamorousTasks = [
  'Build new 3D printer enclosure',
  'Design hackerspace logo',
  'Create LED art installation',
  'Build arcade cabinet',
  'Develop member app',
  'Design t-shirts',
  'Build drone racing track',
  'Create VR setup'
]

const boringTasks = [
  'Clean the bathroom',
  'Take out trash',
  'Update member database',
  'File tax paperwork',
  'Fix broken door handle',
  'Organize tool storage',
  'Vacuum the space',
  'Stock toilet paper',
  'Pay utility bills',
  'Update safety docs'
]

const members = ['Alice', 'Bob', 'Charlie', 'Dana']

const todoTasks = computed(() =>
  tasks.value.filter(t => t.status === 'todo')
)

const doingTasks = computed(() =>
  tasks.value.filter(t => t.status === 'doing')
)

const doneTasks = computed(() =>
  tasks.value.filter(t => t.status === 'done').slice(-5)
)

const stats = computed(() => ({
  done: tasks.value.filter(t => t.status === 'done').length,
  stuck: tasks.value.filter(t => t.stuckWeeks && t.stuckWeeks > 2).length,
  frustration: frustrationLevel.value < 30 ? 'Low' :
              frustrationLevel.value < 70 ? 'Medium' : 'High',
  week: week.value
}))

const addRandomTask = () => {
  const isGlamorous = Math.random() > 0.6
  const taskList = isGlamorous ? glamorousTasks : boringTasks
  const name = taskList[Math.floor(Math.random() * taskList.length)]

  tasks.value.push({
    id: taskIdCounter++,
    name,
    glamour: isGlamorous ? 'high' : 'low',
    status: 'todo',
    stuckWeeks: 0
  })

  logEntries.value.unshift({
    text: `New task: ${name}`,
    type: 'neutral'
  })

  if (logEntries.value.length > 8) {
    logEntries.value.pop()
  }
}

const claimTask = (task: Task) => {
  if (task.status === 'todo') {
    task.status = 'doing'
    task.owner = members[Math.floor(Math.random() * members.length)]
    task.stuckWeeks = 0

    logEntries.value.unshift({
      text: `${task.owner} claimed: ${task.name}`,
      type: 'good'
    })

    if (logEntries.value.length > 8) {
      logEntries.value.pop()
    }
  }
}

const simulateWeek = () => {
  week.value++

  // Move some doing tasks to done
  const doing = tasks.value.filter(t => t.status === 'doing')
  doing.forEach(task => {
    if (Math.random() > 0.3) {
      task.status = 'done'
      logEntries.value.unshift({
        text: `✓ Completed: ${task.name}`,
        type: 'good'
      })
      frustrationLevel.value = Math.max(0, frustrationLevel.value - 5)
    }
  })

  // Auto-claim glamorous tasks
  const glamorousTodos = tasks.value.filter(
    t => t.status === 'todo' && t.glamour === 'high'
  )
  glamorousTodos.forEach(task => {
    if (Math.random() > 0.4) {
      claimTask(task)
    }
  })

  // Boring tasks pile up
  const boringTodos = tasks.value.filter(
    t => t.status === 'todo' && t.glamour === 'low'
  )
  boringTodos.forEach(task => {
    task.stuckWeeks = (task.stuckWeeks || 0) + 1
    if (task.stuckWeeks > 3) {
      frustrationLevel.value = Math.min(100, frustrationLevel.value + 10)
      if (task.stuckWeeks === 4) {
        logEntries.value.unshift({
          text: `⚠ "${task.name}" neglected for ${task.stuckWeeks} weeks`,
          type: 'warn'
        })
      }
    }
  })

  // Add random new tasks
  if (Math.random() > 0.5) {
    addRandomTask()
  }

  // Check for problems
  if (boringTodos.length > 5) {
    logEntries.value.unshift({
      text: 'Boring tasks piling up!',
      type: 'bad'
    })
    frustrationLevel.value = Math.min(100, frustrationLevel.value + 15)
  }

  if (logEntries.value.length > 8) {
    logEntries.value = logEntries.value.slice(0, 8)
  }
}

const resetTasks = () => {
  tasks.value = []
  week.value = 0
  frustrationLevel.value = 10
  taskIdCounter = 0
  logEntries.value = [
    { text: 'Simulation reset. Starting fresh...', type: 'neutral' }
  ]

  // Add initial tasks
  for (let i = 0; i < 3; i++) {
    addRandomTask()
  }
}

// Initialize with some tasks
resetTasks()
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

.explain {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 10px;
  margin: 10px 0;
  font-size: 0.88rem;
  border-left: 3px solid var(--accent);
}

.explain-title {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 6px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.legend-items {
  display: flex;
  gap: 20px;
  font-size: 0.8rem;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.task-indicator {
  font-size: 1.2rem;
}

.task-indicator.glamour {
  color: var(--accent-yellow);
}

.task-indicator.boring {
  color: var(--text-dim);
}

.task-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  flex: 1;
  min-height: 0;
  margin: 10px 0;
}

.task-col {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  max-height: 200px;
}

.task-col-title {
  font-family: 'Space Mono', monospace;
  font-size: 0.6rem;
  color: var(--text-dim);
  text-transform: uppercase;
  text-align: center;
  margin-bottom: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.task-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.task {
  background: var(--bg);
  padding: 7px 9px;
  border-radius: 4px;
  font-size: 0.72rem;
  border-left: 3px solid var(--accent);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}

.task.glamour-low {
  border-left-color: var(--text-dim);
  opacity: 0.7;
}

.task.glamour-high {
  border-left-color: var(--accent-yellow);
}

.task.done {
  opacity: 0.5;
  border-left-color: var(--accent);
}

.task-owner {
  font-size: 0.6rem;
  color: var(--accent);
  font-family: 'Space Mono', monospace;
}

.claim-btn {
  font-family: 'Space Mono', monospace;
  font-size: 0.6rem;
  padding: 3px 8px;
  background: var(--accent);
  color: var(--bg);
  border: none;
  border-radius: 3px;
  cursor: pointer;
  flex-shrink: 0;
}

.claim-btn:hover {
  background: var(--accent-orange);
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

.log {
  background: var(--bg);
  border-radius: 4px;
  padding: 10px;
  font-family: 'Space Mono', monospace;
  font-size: 0.68rem;
  max-height: 80px;
  overflow-y: auto;
  margin-top: auto;
}

.log-entry {
  padding: 3px 0;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 6px;
}

.log-entry:last-child {
  border-bottom: none;
}

.log-entry.good {
  color: var(--accent);
}

.log-entry.bad {
  color: var(--accent-red);
}

.log-entry.warn {
  color: var(--accent-yellow);
}

.log-entry.neutral {
  color: var(--text-dim);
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

@media (max-width: 768px) {
  .task-columns {
    grid-template-columns: 1fr;
  }

  .task-col {
    max-height: 120px;
  }

  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>