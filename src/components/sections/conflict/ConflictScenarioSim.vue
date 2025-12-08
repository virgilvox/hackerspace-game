<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 5B</span>
        </div>
        <h2 class="chapter-title">Conflict Scenarios</h2>
      </div>

      <div class="sim-box">
        <div class="sim-label">
          <Icon name="shield-question" :size="18" />
          <span>SIMULATION: CONFLICT RESOLUTION</span>
        </div>

        <div class="scenario-card">
          <div class="scenario-title">
            <Icon :name="currentScenario.icon" :size="20" />
            <span>{{ currentScenario.title }}</span>
          </div>
          <p class="scenario-desc">{{ currentScenario.description }}</p>

          <div class="choices">
            <button
              v-for="(choice, idx) in currentScenario.choices"
              :key="idx"
              class="choice-btn"
              @click="makeChoice(idx)"
            >
              <Icon :name="choice.icon" :size="18" />
              <span>{{ choice.text }}</span>
            </button>
          </div>

          <div v-if="outcome" class="outcome" :class="outcome.type">
            <div class="outcome-title">
              <Icon :name="outcome.icon" :size="18" />
              <span>{{ outcome.title }}</span>
            </div>
            <p>{{ outcome.text }}</p>
            <p class="outcome-impact">
              <strong>Impact:</strong> {{ outcome.impact }}
            </p>
          </div>
        </div>

        <div class="controls">
          <button class="btn" @click="nextScenario">
            <Icon name="arrow-right" :size="18" />
            Next Scenario
          </button>
          <button class="btn" @click="showBestPractice">
            <Icon name="sparkles" :size="18" />
            Best Practice
          </button>
          <button class="btn" @click="resetScenarios">
            <Icon name="rotate-ccw" :size="18" />
            Reset
          </button>
        </div>

        <div class="stats">
          <div class="stat">
            <div class="stat-value">{{ stats.harmony }}%</div>
            <div class="stat-label">Harmony</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.resolved }}</div>
            <div class="stat-label">Resolved</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.festering }}</div>
            <div class="stat-label">Festering</div>
          </div>
          <div class="stat">
            <div class="stat-value">{{ stats.health }}</div>
            <div class="stat-label">Health</div>
          </div>
        </div>

        <div class="insight-box">
          <Icon name="lightbulb" :size="18" />
          <span>
            <strong>Key insight:</strong> {{ currentInsight }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Choice {
  text: string
  icon: string
  result: 'good' | 'neutral' | 'bad'
  harmony: number
}

interface Outcome {
  title: string
  text: string
  impact: string
  icon: string
  type: string
}

interface Scenario {
  title: string
  icon: string
  description: string
  choices: Choice[]
  bestChoice: number
  lesson: string
}

const scenarios: Scenario[] = [
  {
    title: "The Broken Tool",
    icon: "alert-triangle",
    description: "Someone broke the expensive laser cutter and didn't tell anyone. It sat broken for a week before being discovered. The person responsible is known but hasn't come forward. What do you do?",
    choices: [
      {
        text: "Public shaming in the forum",
        icon: "alert-octagon",
        result: "bad",
        harmony: -30
      },
      {
        text: "Private conversation + repair training",
        icon: "message-circle",
        result: "good",
        harmony: 10
      },
      {
        text: "Ignore it and fix quietly",
        icon: "eye",
        result: "neutral",
        harmony: -10
      },
      {
        text: "Ban them immediately",
        icon: "ban",
        result: "bad",
        harmony: -40
      }
    ],
    bestChoice: 1,
    lesson: "Address issues directly but privately first. Focus on education over punishment."
  },
  {
    title: "The Meeting Monopolizer",
    icon: "message-circle",
    description: "One member dominates every meeting with long speeches about their ideas but never follows through with action. Other members have stopped attending meetings. How do you handle this?",
    choices: [
      {
        text: "Implement strict time limits",
        icon: "clock",
        result: "good",
        harmony: 15
      },
      {
        text: "Let them talk it out",
        icon: "message-circle",
        result: "bad",
        harmony: -25
      },
      {
        text: "Require proposals to include commitment",
        icon: "clipboard-list",
        result: "good",
        harmony: 20
      },
      {
        text: "Call them out publicly",
        icon: "alert-circle",
        result: "bad",
        harmony: -20
      }
    ],
    bestChoice: 2,
    lesson: "In do-ocracy, talk without action has no authority. Require commitment with proposals."
  },
  {
    title: "The Missing Stair",
    icon: "alert-circle",
    description: "A long-time member makes newcomers uncomfortable with inappropriate comments. Everyone knows about it but works around them. A new member just complained. What's your response?",
    choices: [
      {
        text: "Tell newcomer to avoid them",
        icon: "eye",
        result: "bad",
        harmony: -35
      },
      {
        text: "Formal warning + code of conduct",
        icon: "shield",
        result: "good",
        harmony: 5
      },
      {
        text: "Hope they'll improve naturally",
        icon: "clock",
        result: "bad",
        harmony: -40
      },
      {
        text: "Immediate enforcement action",
        icon: "shield-question",
        result: "good",
        harmony: 10
      }
    ],
    bestChoice: 3,
    lesson: "Fix missing stairs immediately. Tolerating bad actors drives away good members."
  },
  {
    title: "The Resource Hoarder",
    icon: "package",
    description: "A member has been storing personal projects in the common area for months, taking up valuable space. They claim they're 'almost done' but never finish. Members are frustrated.",
    choices: [
      {
        text: "Set a firm deadline with consequences",
        icon: "calendar",
        result: "good",
        harmony: 15
      },
      {
        text: "Throw their stuff away",
        icon: "trash",
        result: "bad",
        harmony: -45
      },
      {
        text: "Create personal storage policy",
        icon: "file-plus",
        result: "good",
        harmony: 20
      },
      {
        text: "Keep asking nicely",
        icon: "message-circle",
        result: "bad",
        harmony: -15
      }
    ],
    bestChoice: 2,
    lesson: "Clear policies prevent conflicts. Apply rules consistently to everyone."
  },
  {
    title: "The Founder's Veto",
    icon: "star",
    description: "The space founder keeps blocking changes that the majority wants, citing 'the original vision.' They don't do much work anymore but still have strong opinions. The community is split.",
    choices: [
      {
        text: "Honor founder's vision",
        icon: "star",
        result: "bad",
        harmony: -20
      },
      {
        text: "Vote them out entirely",
        icon: "ban",
        result: "bad",
        harmony: -50
      },
      {
        text: "Create advisory role transition",
        icon: "git-branch",
        result: "good",
        harmony: 25
      },
      {
        text: "Ignore and proceed anyway",
        icon: "arrow-right",
        result: "neutral",
        harmony: -10
      }
    ],
    bestChoice: 2,
    lesson: "Graceful transitions preserve history while allowing evolution. Honor the past, build the future."
  }
]

const currentScenarioIndex = ref(0)
const currentScenario = computed(() => scenarios[currentScenarioIndex.value])
const outcome = ref<Outcome | null>(null)
const totalResolved = ref(0)
const totalFestering = ref(0)
const harmonyLevel = ref(100)

const stats = computed(() => ({
  harmony: Math.max(0, Math.min(100, harmonyLevel.value)),
  resolved: totalResolved.value,
  festering: totalFestering.value,
  health: harmonyLevel.value > 70 ? 'Good' : harmonyLevel.value > 40 ? 'Fair' : 'Poor'
}))

const currentInsight = computed(() => {
  if (harmonyLevel.value < 30) {
    return "Unresolved conflicts destroy communities. Address problems directly and fairly."
  }
  if (totalFestering.value > 2) {
    return "Ignoring problems doesn't make them go away. They fester and multiply."
  }
  if (totalResolved.value > 3) {
    return "Good conflict resolution builds trust and strengthens the community."
  }
  return "Not all conflict is bad. Essential conflict about values can improve the space."
})

const makeChoice = (choiceIndex: number) => {
  const choice = currentScenario.value.choices[choiceIndex]
  harmonyLevel.value += choice.harmony

  let outcomeData: Outcome

  if (choice.result === 'good') {
    totalResolved.value++
    outcomeData = {
      title: "Conflict Resolved",
      text: "Your approach addressed the root issue while preserving community trust.",
      impact: `Harmony ${choice.harmony > 0 ? '+' : ''}${choice.harmony}%`,
      icon: "check-circle",
      type: "good"
    }
  } else if (choice.result === 'neutral') {
    outcomeData = {
      title: "Temporary Fix",
      text: "This delays the problem but doesn't solve it. It will likely resurface.",
      impact: `Harmony ${choice.harmony}%`,
      icon: "clock",
      type: "neutral"
    }
  } else {
    totalFestering.value++
    outcomeData = {
      title: "Conflict Worsened",
      text: "This approach created more problems than it solved. Trust is damaged.",
      impact: `Harmony ${choice.harmony}%`,
      icon: "alert-circle",
      type: "bad"
    }
  }

  outcome.value = outcomeData
}

const nextScenario = () => {
  currentScenarioIndex.value = (currentScenarioIndex.value + 1) % scenarios.length
  outcome.value = null
}

const showBestPractice = () => {
  const bestIdx = currentScenario.value.bestChoice
  const bestChoice = currentScenario.value.choices[bestIdx]

  outcome.value = {
    title: "Best Practice",
    text: currentScenario.value.lesson,
    impact: `Recommended: "${bestChoice.text}"`,
    icon: "sparkles",
    type: "best"
  }
}

const resetScenarios = () => {
  currentScenarioIndex.value = 0
  outcome.value = null
  totalResolved.value = 0
  totalFestering.value = 0
  harmonyLevel.value = 100
}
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

.scenario-card {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
}

.scenario-title {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent-orange);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.scenario-desc {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text);
  margin-bottom: 16px;
}

.choices {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.choice-btn {
  background: var(--bg);
  border: 1px solid var(--border);
  padding: 10px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  color: var(--text-dim);
  text-align: left;
}

.choice-btn:hover {
  border-color: var(--accent);
  background: var(--bg-card);
  color: var(--text);
  transform: translateY(-2px);
}

.outcome {
  margin-top: 12px;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid;
  animation: fadeIn 0.3s;
}

.outcome.good {
  background: rgba(0,212,170,0.1);
  border-color: var(--accent);
}

.outcome.neutral {
  background: rgba(255,209,102,0.1);
  border-color: var(--accent-yellow);
}

.outcome.bad {
  background: rgba(239,71,111,0.1);
  border-color: var(--accent-red);
}

.outcome.best {
  background: rgba(255,107,53,0.1);
  border-color: var(--accent-orange);
}

.outcome-title {
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.outcome.good .outcome-title {
  color: var(--accent);
}

.outcome.neutral .outcome-title {
  color: var(--accent-yellow);
}

.outcome.bad .outcome-title {
  color: var(--accent-red);
}

.outcome.best .outcome-title {
  color: var(--accent-orange);
}

.outcome p {
  font-size: 0.85rem;
  margin-bottom: 8px;
}

.outcome-impact {
  font-size: 0.75rem;
  color: var(--text-dim);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

@media (max-width: 600px) {
  .choices {
    grid-template-columns: 1fr;
  }

  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>