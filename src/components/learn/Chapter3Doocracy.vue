<template>
  <div class="chapter">
    <div class="chapter-header">
      <span class="chapter-number">Chapter 3</span>
      <h2 class="chapter-title">Do-ocracy: Who Does, Decides</h2>
    </div>

    <div class="prose">
      <p>
        "Do-ocracy" is a governance model where <span class="highlight">authority comes from doing</span>.
        If you want something done, do it yourself or convince someone else to do it. The person organizing
        the food pool gets to decide what food to buy. The person maintaining the laser cutter makes the
        rules for the laser cutter.
      </p>

      <div class="quote-block">
        <p>
          "It is a misconception that, in a do-ocracy, nobody is in charge. The people doing stuff have
          authority over that project, although the power they have is non-coercive and they lose that
          power when they stop doing stuff."
        </p>
      </div>

      <p>This sounds great in theory. In practice, it creates interesting dynamics:</p>
    </div>

    <div class="sim-container">
      <div class="sim-title">Simulation: Do-ocracy Task Board</div>

      <p class="text-sm text-gray-400 mb-4">
        Watch tasks move through a do-ocracy. Click tasks to claim them, or watch what happens when no one does.
      </p>

      <!-- Mobile-optimized task board -->
      <div class="task-board">
        <div class="task-column">
          <div class="task-column-title">Needs Doing</div>
          <div class="task-list" ref="todoColumn">
            <div v-for="task in todoTasks" :key="task.id" class="task-card">
              <div class="task-name">{{ task.name }}</div>
              <div class="task-glamour" :class="`glamour-${task.glamour}`">
                {{ task.glamour }} priority
              </div>
              <button @click="claimTask(task)" class="task-claim-btn">
                Claim
              </button>
            </div>
          </div>
        </div>

        <div class="task-column">
          <div class="task-column-title">In Progress</div>
          <div class="task-list" ref="doingColumn">
            <div v-for="task in doingTasks" :key="task.id" class="task-card in-progress">
              <div class="task-name">{{ task.name }}</div>
              <div class="task-owner flex items-center gap-1">
                <WrenchScrewdriverIcon class="w-3 h-3" />
                <span>Builder</span>
              </div>
            </div>
          </div>
        </div>

        <div class="task-column hidden md:block">
          <div class="task-column-title">Done</div>
          <div class="task-list" ref="doneColumn">
            <div v-for="task in doneTasks" :key="task.id" class="task-card done">
              <div class="task-name">{{ task.name }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="controls-row">
        <button @click="addTask" class="btn-action">+ New Task</button>
        <button @click="simulateWeek" class="btn-action">Simulate Week</button>
        <button @click="resetTasks" class="btn-action">Reset</button>
      </div>

      <div class="meter-container">
        <div class="meter-label">Community Frustration</div>
        <div class="meter-bar">
          <div class="meter-fill" :class="frustrationClass" :style="{width: frustration + '%'}"></div>
        </div>
        <div class="meter-hint">{{ frustrationHint }}</div>
      </div>

      <div class="event-log">
        <div v-for="(event, i) in events.slice(0, 5)" :key="i" class="log-entry" :class="event.type">
          {{ event.message }}
        </div>
      </div>

      <div class="insight-box">
        <p>
          <strong>Key insight:</strong> Do-ocracy works when builders are present and appreciated.
          It fails when talkers block without doing, or when no one wants the "boring" tasks like
          cleaning and admin.
        </p>
      </div>
    </div>

    <div class="prose mt-8">
      <h3 class="text-orange-400 text-xl mb-4">The Do-ocracy Failure Modes</h3>

      <div class="failure-modes">
        <div class="failure-mode">
          <h4>1. The Vetocracy Problem</h4>
          <p>
            When someone who doesn't do the work blocks those who do. "I don't like how you're
            running the workshop" without offering to help.
          </p>
        </div>

        <div class="failure-mode">
          <h4>2. The Invisible Labor Problem</h4>
          <p>
            Cleaning, admin, and maintenance aren't glamorous. Those who do them burn out while
            others get credit for flashy projects.
          </p>
        </div>

        <div class="failure-mode">
          <h4>3. The Irreversibility Trap</h4>
          <p>
            Someone throws away "junk" that was actually someone's project. Do-ocracy doesn't
            handle irreversible decisions well.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { WrenchScrewdriverIcon } from '@heroicons/vue/24/outline'

interface Task {
  id: number
  name: string
  glamour: 'high' | 'medium' | 'low'
  status: 'todo' | 'doing' | 'done'
  weeks: number
}

const taskTemplates = [
  { name: 'Fix 3D printer', glamour: 'high' },
  { name: 'Clean bathroom', glamour: 'low' },
  { name: 'Organize workshop', glamour: 'medium' },
  { name: 'Update wiki docs', glamour: 'low' },
  { name: 'Build LED sign', glamour: 'high' },
  { name: 'Take out trash', glamour: 'low' },
  { name: 'Teach soldering class', glamour: 'high' },
  { name: 'Pay utility bills', glamour: 'low' }
]

const tasks = ref<Task[]>([])
const frustration = ref(10)
const events = ref<{message: string, type: string}[]>([])
let nextId = 0

const todoTasks = computed(() => tasks.value.filter(t => t.status === 'todo'))
const doingTasks = computed(() => tasks.value.filter(t => t.status === 'doing'))
const doneTasks = computed(() => tasks.value.filter(t => t.status === 'done'))

const frustrationClass = computed(() => {
  if (frustration.value < 40) return 'bg-green-400'
  if (frustration.value < 70) return 'bg-yellow-400'
  return 'bg-red-400'
})

const frustrationHint = computed(() => {
  if (frustration.value < 40) return 'Community is happy'
  if (frustration.value < 70) return 'Tension is building'
  return 'Crisis point - members may leave'
})

const addTask = () => {
  const template = taskTemplates[Math.floor(Math.random() * taskTemplates.length)]
  tasks.value.push({
    id: nextId++,
    name: template.name,
    glamour: template.glamour as any,
    status: 'todo',
    weeks: 0
  })
  logEvent(`New task: "${template.name}"`, 'neutral')
}

const claimTask = (task: Task) => {
  task.status = 'doing'
  frustration.value = Math.max(0, frustration.value - 5)
  logEvent(`Task claimed: "${task.name}"`, 'positive')
}

const simulateWeek = () => {
  tasks.value.forEach(task => {
    if (task.status === 'doing') {
      task.weeks++
      if (task.weeks >= 2 || Math.random() > 0.5) {
        task.status = 'done'
        logEvent(`Completed: "${task.name}"`, 'positive')
      }
    } else if (task.status === 'todo') {
      task.weeks++
      const claimChance = task.glamour === 'high' ? 0.4 : task.glamour === 'medium' ? 0.2 : 0.05
      if (Math.random() < claimChance) {
        task.status = 'doing'
        logEvent(`Auto-claimed: "${task.name}"`, 'positive')
      } else if (task.weeks > 3 && task.glamour === 'low') {
        frustration.value = Math.min(100, frustration.value + 10)
        logEvent(`"${task.name}" still undone... frustration builds`, 'negative')
      }
    }
  })

  if (Math.random() > 0.5) addTask()
}

const resetTasks = () => {
  tasks.value = []
  frustration.value = 10
  events.value = []
  nextId = 0
  for (let i = 0; i < 4; i++) addTask()
  logEvent('Hackerspace opened. Tasks await...', 'neutral')
}

const logEvent = (message: string, type: string) => {
  events.value.unshift({ message, type })
  if (events.value.length > 20) events.value.pop()
}

// Initialize
resetTasks()
</script>

<style scoped>
.task-board {
  @apply grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 mb-4;
}

.task-column {
  @apply bg-dark-700 rounded-lg p-2 md:p-3;
}

.task-column-title {
  @apply font-mono text-xs md:text-sm text-gray-400 text-center mb-2 uppercase;
}

.task-list {
  @apply space-y-2 min-h-[150px] md:min-h-[200px];
}

.task-card {
  @apply bg-dark-900 p-2 md:p-3 rounded text-xs md:text-sm;
  @apply border-l-4 border-cyan-400;
}

.task-card.in-progress {
  @apply border-orange-400;
}

.task-card.done {
  @apply border-green-400 opacity-60;
}

.task-name {
  @apply font-medium mb-1;
}

.task-glamour {
  @apply text-xs text-gray-500 mb-2;
}

.glamour-high { @apply text-cyan-400; }
.glamour-medium { @apply text-yellow-400; }
.glamour-low { @apply text-gray-500; }

.task-owner {
  @apply text-xs text-gray-400;
}

.task-claim-btn {
  @apply bg-dark-700 px-2 py-1 rounded text-xs hover:bg-cyan-400 hover:text-dark-900 transition-colors;
}

.controls-row {
  @apply flex flex-wrap gap-2 mb-4;
}

.btn-action {
  @apply flex-1 md:flex-initial px-3 py-2 bg-dark-700 rounded text-xs md:text-sm;
  @apply hover:bg-orange-500 hover:text-dark-900 transition-colors;
}

.meter-container {
  @apply mb-4;
}

.meter-label {
  @apply font-mono text-xs text-gray-400 mb-2;
}

.meter-bar {
  @apply h-3 bg-dark-900 rounded-full overflow-hidden;
}

.meter-fill {
  @apply h-full transition-all duration-500;
}

.meter-hint {
  @apply text-xs text-gray-500 mt-1;
}

.event-log {
  @apply bg-dark-900 rounded p-3 mb-4 max-h-32 overflow-y-auto;
}

.log-entry {
  @apply text-xs py-1 border-b border-gray-800 last:border-0;
}

.log-entry.positive { @apply text-cyan-400; }
.log-entry.negative { @apply text-red-400; }
.log-entry.neutral { @apply text-yellow-400; }

.failure-modes {
  @apply space-y-4;
}

.failure-mode {
  @apply bg-dark-700 p-4 rounded-lg;
}

.failure-mode h4 {
  @apply font-bold text-orange-400 mb-2;
}

.failure-mode p {
  @apply text-sm text-gray-300;
}
</style>