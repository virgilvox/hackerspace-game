<template>
  <section class="view taskboard-view">
    <div class="view-content">
      <div class="sim-header">
        <h3 class="sim-title">Do-ocracy Task Board</h3>
        <p class="sim-desc">Watch how different tasks get claimed (or ignored)</p>
      </div>

      <div class="task-board">
        <div class="column">
          <div class="column-header">
            <Icon name="circle" :size="18" />
            <span>TODO</span>
            <span class="count">{{ todoTasks.length }}</span>
          </div>
          <div class="task-list">
            <div
              v-for="task in todoTasks"
              :key="task.id"
              class="task"
              :class="`glamour-${task.glamour}`"
            >
              <span>{{ task.name }}</span>
              <button class="claim-btn" @click="claimTask(task.id)">Claim</button>
            </div>
          </div>
        </div>

        <div class="column">
          <div class="column-header">
            <Icon name="clock" :size="18" />
            <span>DOING</span>
            <span class="count">{{ doingTasks.length }}</span>
          </div>
          <div class="task-list">
            <div
              v-for="task in doingTasks"
              :key="task.id"
              class="task"
              :class="`glamour-${task.glamour}`"
            >
              <span>{{ task.name }}</span>
              <span class="doer">{{ task.doer }}</span>
            </div>
          </div>
        </div>

        <div class="column">
          <div class="column-header">
            <Icon name="check-circle" :size="18" />
            <span>DONE</span>
            <span class="count">{{ doneTasks.length }}</span>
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

      <div class="stats">
        <div class="stat">
          <div class="stat-value">{{ doneCount }}</div>
          <div class="stat-label">Completed</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ stuckCount }}</div>
          <div class="stat-label">Stuck</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ frustration }}</div>
          <div class="stat-label">Frustration</div>
        </div>
      </div>

      <div class="controls">
        <button class="sim-btn" @click="simulateWeek">
          <Icon name="fast-forward" :size="18" />
          <span>Week</span>
        </button>
        <button class="sim-btn" @click="addTask">
          <Icon name="plus" :size="18" />
          <span>Add Task</span>
        </button>
        <button class="sim-btn" @click="reset">
          <Icon name="rotate-ccw" :size="18" />
          <span>Reset</span>
        </button>
      </div>

      <div class="insight-box">
        <Icon name="lightbulb" :size="18" />
        <p>
          <strong>Notice:</strong> Glamorous tasks (green) get claimed quickly.
          Boring but essential tasks (gray) pile up. This is do-ocracy's weakness.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>See failure modes</span>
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

interface Task {
  id: number
  name: string
  glamour: 'high' | 'med' | 'low'
  status: 'todo' | 'doing' | 'done'
  doer?: string
  age: number
}

const taskTemplates = [
  { name: 'Fix 3D printer', glamour: 'high' as const },
  { name: 'Build LED sign', glamour: 'high' as const },
  { name: 'Teach workshop', glamour: 'high' as const },
  { name: 'Clean bathroom', glamour: 'low' as const },
  { name: 'Take out trash', glamour: 'low' as const },
  { name: 'Pay bills', glamour: 'low' as const },
  { name: 'Update wiki', glamour: 'low' as const },
  { name: 'Organize tools', glamour: 'med' as const },
  { name: 'Stock supplies', glamour: 'med' as const }
]

const tasks = ref<Task[]>([])
const doneCount = ref(0)
const frustration = ref('Low')
let nextId = 1

const todoTasks = computed(() => tasks.value.filter(t => t.status === 'todo'))
const doingTasks = computed(() => tasks.value.filter(t => t.status === 'doing'))
const doneTasks = computed(() => tasks.value.filter(t => t.status === 'done').slice(-5))
const stuckCount = computed(() => todoTasks.value.filter(t => t.age > 2 && t.glamour === 'low').length)

const addTask = () => {
  const template = taskTemplates[Math.floor(Math.random() * taskTemplates.length)]
  tasks.value.push({
    id: nextId++,
    ...template,
    status: 'todo',
    age: 0
  })
}

const claimTask = (id: number) => {
  const task = tasks.value.find(t => t.id === id)
  if (task && task.status === 'todo') {
    task.status = 'doing'
    task.doer = 'You'
  }
}

const simulateWeek = () => {
  tasks.value.forEach(task => {
    if (task.status === 'todo') {
      task.age++
      // AI claims tasks based on glamour
      const claimChance = task.glamour === 'high' ? 0.6 : task.glamour === 'med' ? 0.3 : 0.1
      if (Math.random() < claimChance) {
        task.status = 'doing'
        task.doer = ['Alice', 'Bob', 'Charlie'][Math.floor(Math.random() * 3)]
      }
    } else if (task.status === 'doing' && Math.random() > 0.3) {
      task.status = 'done'
      doneCount.value++
    }
  })

  // Add new tasks
  if (Math.random() > 0.4) addTask()

  // Update frustration
  const stuck = stuckCount.value
  frustration.value = stuck > 5 ? 'High' : stuck > 2 ? 'Medium' : 'Low'
}

const reset = () => {
  tasks.value = []
  doneCount.value = 0
  frustration.value = 'Low'
  nextId = 1

  // Add initial tasks
  for (let i = 0; i < 5; i++) {
    addTask()
  }
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  reset()
  setTimeout(() => {
    emit('complete')
  }, 2000)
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
  max-width: 800px;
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

.task-board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
  background: var(--bg-card);
  padding: 20px;
  border-radius: 12px;
}

.column {
  display: flex;
  flex-direction: column;
}

.column-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: var(--bg-elevated);
  border-radius: 6px;
  margin-bottom: 12px;
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  text-transform: uppercase;
}

.count {
  margin-left: auto;
  background: var(--accent);
  color: var(--bg);
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 200px;
}

.task {
  background: var(--bg);
  border-left: 3px solid;
  padding: 10px;
  border-radius: 0 4px 4px 0;
  font-size: 0.85rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.task.glamour-high {
  border-color: var(--accent);
}

.task.glamour-med {
  border-color: var(--accent-yellow);
}

.task.glamour-low {
  border-color: var(--border);
  opacity: 0.7;
}

.task.done {
  opacity: 0.5;
  text-decoration: line-through;
}

.claim-btn {
  font-family: 'Space Mono', monospace;
  font-size: 0.65rem;
  padding: 4px 10px;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  border-radius: 3px;
  cursor: pointer;
  text-transform: uppercase;
}

.claim-btn:hover {
  background: var(--accent);
}

.doer {
  font-size: 0.75rem;
  color: var(--accent);
  font-family: 'Space Mono', monospace;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat {
  background: var(--bg-card);
  padding: 16px;
  border-radius: 8px;
  text-align: center;
}

.stat-value {
  font-family: 'Space Mono', monospace;
  font-size: 1.8rem;
  color: var(--accent);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.75rem;
  color: var(--text-dim);
  text-transform: uppercase;
}

.controls {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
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

.insight-box {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 24px;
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
  .task-board {
    grid-template-columns: 1fr;
  }

  .stats {
    grid-template-columns: 1fr;
  }

  .controls {
    flex-direction: column;
  }
}
</style>