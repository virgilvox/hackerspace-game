<template>
  <div class="chapter">
    <div class="chapter-header">
      <span class="chapter-number">Chapter 5</span>
      <h2 class="chapter-title">Conflict: Essential vs Inessential</h2>
    </div>

    <div class="prose">
      <p>
        Not all conflict is bad. <span class="highlight">Essential conflict</span> is about
        genuinely different values, limited resources, or competing visions. It's necessary
        and productive when handled well.
      </p>

      <p>
        <span class="highlight">Inessential conflict</span> is drama. It's about personalities,
        not problems. It drains energy without resolving anything.
      </p>

      <div class="quote-block">
        <p>
          "Rules are good for providing a framework for working through essential conflict.
          But don't fall into the trap of thinking that good rules, or good intentions, can
          save you from inessential conflict—because it's created by people."
        </p>
      </div>
    </div>

    <div class="sim-container">
      <div class="sim-title">Conflict Scenarios</div>

      <p class="text-sm text-gray-400 mb-4">
        Choose your response to each scenario. See how different approaches affect community health.
      </p>

      <div class="proposal-card">
        <div class="proposal-title">{{ currentScenario.title }}</div>
        <p class="text-sm text-gray-300 mb-4">{{ currentScenario.description }}</p>

        <div class="space-y-2">
          <button
            v-for="option in currentScenario.options"
            :key="option.id"
            @click="selectOption(option)"
            class="option-btn"
            :class="selectedOption?.id === option.id ? 'selected' : ''"
          >
            <component :is="option.icon" class="w-4 h-4 flex-shrink-0" />
            <span class="text-left">{{ option.text }}</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 mb-4">
        <div class="stat-card">
          <div class="stat-value" :class="harmonyClass">{{ harmony }}%</div>
          <div class="stat-label">Harmony</div>
        </div>
        <div class="stat-card">
          <div class="stat-value text-green-400">{{ resolved }}</div>
          <div class="stat-label">Resolved</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" :class="festeringClass">{{ festering }}</div>
          <div class="stat-label">Festering</div>
        </div>
      </div>

      <div class="controls-row">
        <button @click="nextScenario" class="btn-action">
          <ArrowPathIcon class="w-4 h-4 inline mr-1" />
          Next Scenario
        </button>
        <button @click="reset" class="btn-action">
          <XMarkIcon class="w-4 h-4 inline mr-1" />
          Reset
        </button>
      </div>

      <div class="event-log">
        <div v-for="(event, i) in events.slice(0, 5)" :key="i" class="log-entry" :class="event.type">
          <component :is="event.icon" class="w-3 h-3 inline mr-1" />
          {{ event.message }}
        </div>
      </div>

      <div class="insight-box" v-if="selectedOption">
        <p>
          <strong>Result:</strong> {{ selectedOption.result }}
        </p>
      </div>
    </div>

    <div class="prose mt-8">
      <h3 class="text-orange-400 text-xl mb-4">The Missing Stair</h3>

      <p>
        In many communities, there's a "missing stair"—a person everyone works around.
        "Oh, don't leave your tools near Bob, he takes things." "Don't be alone with Carol,
        she's... difficult."
      </p>

      <p>
        The community adapts to the dysfunction rather than addressing it. New members,
        who don't know to avoid the missing stair, get hurt. The pattern continues.
      </p>

      <p>
        Healthy hackerspaces fix the stair. They have clear codes of conduct and
        <span class="highlight">actually enforce them</span>.
      </p>

      <div class="conflict-types mt-8">
        <h3 class="text-orange-400 text-xl mb-4">Types of Conflict</h3>

        <div class="conflict-grid">
          <div class="conflict-card essential">
            <FireIcon class="w-6 h-6 text-orange-400 mb-2" />
            <h4>Essential Conflict</h4>
            <ul class="text-xs text-gray-400 space-y-1">
              <li>Resource allocation</li>
              <li>Vision and direction</li>
              <li>Safety standards</li>
              <li>Membership criteria</li>
            </ul>
            <p class="text-xs text-green-400 mt-2">
              Can be productive when handled well
            </p>
          </div>

          <div class="conflict-card inessential">
            <ExclamationTriangleIcon class="w-6 h-6 text-red-400 mb-2" />
            <h4>Inessential Conflict</h4>
            <ul class="text-xs text-gray-400 space-y-1">
              <li>Personal attacks</li>
              <li>Past grievances</li>
              <li>Power struggles</li>
              <li>Gossip and drama</li>
            </ul>
            <p class="text-xs text-red-400 mt-2">
              Always destructive, must be stopped
            </p>
          </div>
        </div>
      </div>

      <div class="resolution-strategies mt-8">
        <h3 class="text-orange-400 text-xl mb-4">Conflict Resolution Strategies</h3>

        <div class="strategy-list">
          <div class="strategy-item">
            <ChatBubbleLeftRightIcon class="w-5 h-5 text-blue-400 flex-shrink-0" />
            <div>
              <strong>Direct Communication:</strong> Address issues immediately and directly
              with the person involved. Most conflicts stem from misunderstandings.
            </div>
          </div>

          <div class="strategy-item">
            <ScaleIcon class="w-5 h-5 text-purple-400 flex-shrink-0" />
            <div>
              <strong>Mediation:</strong> Bring in a neutral third party when direct communication
              fails. Set ground rules for respectful discussion.
            </div>
          </div>

          <div class="strategy-item">
            <DocumentTextIcon class="w-5 h-5 text-green-400 flex-shrink-0" />
            <div>
              <strong>Clear Policies:</strong> Have written codes of conduct and enforcement
              procedures before conflicts arise. Apply them consistently.
            </div>
          </div>

          <div class="strategy-item">
            <HandRaisedIcon class="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <div>
              <strong>Temporary Separation:</strong> Sometimes people need space. Temporary
              bans or cooling-off periods can prevent escalation.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowPathIcon,
  XMarkIcon,
  ChatBubbleLeftRightIcon,
  ExclamationTriangleIcon,
  FireIcon,
  ScaleIcon,
  DocumentTextIcon,
  HandRaisedIcon,
  ShieldCheckIcon,
  XCircleIcon,
  CheckCircleIcon
} from '@heroicons/vue/24/outline'

interface Option {
  id: number
  text: string
  icon: any
  result: string
  harmonyChange: number
  resolvesConflict: boolean
  createsFestring: boolean
}

interface Scenario {
  title: string
  description: string
  options: Option[]
}

const scenarios: Scenario[] = [
  {
    title: "The Tool Borrower",
    description: "A member keeps borrowing tools without returning them. Other members are getting frustrated but no one wants to confront them directly.",
    options: [
      {
        id: 1,
        text: "Post passive-aggressive notes around the space",
        icon: DocumentTextIcon,
        result: "The notes create more tension. The borrower feels attacked, drama ensues.",
        harmonyChange: -20,
        resolvesConflict: false,
        createsFestring: true
      },
      {
        id: 2,
        text: "Have a direct conversation about tool return policies",
        icon: ChatBubbleLeftRightIcon,
        result: "Direct communication works! They didn't realize it was a problem. Tools start returning.",
        harmonyChange: 10,
        resolvesConflict: true,
        createsFestring: false
      },
      {
        id: 3,
        text: "Implement a tool checkout system",
        icon: ShieldCheckIcon,
        result: "System solution prevents future issues. Some grumble about bureaucracy but it works.",
        harmonyChange: -5,
        resolvesConflict: true,
        createsFestring: false
      }
    ]
  },
  {
    title: "The Loud Project",
    description: "Someone is running power tools late at night. Neighbors are complaining and threatening to call authorities.",
    options: [
      {
        id: 1,
        text: "Immediately ban the member",
        icon: XCircleIcon,
        result: "Member feels unfairly treated. Community divides over whether it was too harsh.",
        harmonyChange: -15,
        resolvesConflict: true,
        createsFestring: true
      },
      {
        id: 2,
        text: "Set clear quiet hours and post them prominently",
        icon: DocumentTextIcon,
        result: "Clear rules help. Most comply, occasional reminders needed but it works.",
        harmonyChange: 5,
        resolvesConflict: true,
        createsFestring: false
      },
      {
        id: 3,
        text: "Let members self-regulate",
        icon: HandRaisedIcon,
        result: "Without clear guidance, conflicts continue. Eventually authorities get involved.",
        harmonyChange: -30,
        resolvesConflict: false,
        createsFestring: true
      }
    ]
  },
  {
    title: "The Vision Split",
    description: "Half the members want to focus on education and outreach, the other half want a members-only workshop space. Tensions are rising.",
    options: [
      {
        id: 1,
        text: "Vote and let the majority decide",
        icon: ScaleIcon,
        result: "The losing side feels marginalized. Some members leave to start their own space.",
        harmonyChange: -25,
        resolvesConflict: false,
        createsFestring: true
      },
      {
        id: 2,
        text: "Find a compromise: scheduled times for each",
        icon: CheckCircleIcon,
        result: "Both groups get what they need. Some scheduling conflicts but overall it works.",
        harmonyChange: 15,
        resolvesConflict: true,
        createsFestring: false
      },
      {
        id: 3,
        text: "Avoid the discussion and hope it resolves itself",
        icon: ExclamationTriangleIcon,
        result: "The conflict festers. Passive-aggressive behavior increases. Nothing gets done.",
        harmonyChange: -10,
        resolvesConflict: false,
        createsFestring: true
      }
    ]
  },
  {
    title: "The Missing Funds",
    description: "$500 is missing from the donation box. No one knows what happened but suspicions are growing.",
    options: [
      {
        id: 1,
        text: "Launch a witch hunt to find the thief",
        icon: FireIcon,
        result: "Accusations fly. Trust destroyed. The real issue (poor cash handling) isn't addressed.",
        harmonyChange: -40,
        resolvesConflict: false,
        createsFestring: true
      },
      {
        id: 2,
        text: "Implement better financial controls going forward",
        icon: ShieldCheckIcon,
        result: "Focus on prevention not blame. Trust slowly rebuilds with transparency.",
        harmonyChange: 0,
        resolvesConflict: true,
        createsFestring: false
      },
      {
        id: 3,
        text: "Sweep it under the rug to maintain harmony",
        icon: HandRaisedIcon,
        result: "Lack of accountability breeds resentment. Problem likely to repeat.",
        harmonyChange: -15,
        resolvesConflict: false,
        createsFestring: true
      }
    ]
  }
]

const currentScenarioIndex = ref(0)
const currentScenario = computed(() => scenarios[currentScenarioIndex.value])
const selectedOption = ref<Option | null>(null)
const harmony = ref(100)
const resolved = ref(0)
const festering = ref(0)
const events = ref<{message: string, type: string, icon: any}[]>([])

const harmonyClass = computed(() => {
  if (harmony.value >= 70) return 'text-green-400'
  if (harmony.value >= 40) return 'text-yellow-400'
  return 'text-red-400'
})

const festeringClass = computed(() => {
  if (festering.value === 0) return 'text-green-400'
  if (festering.value <= 2) return 'text-yellow-400'
  return 'text-red-400'
})

const selectOption = (option: Option) => {
  selectedOption.value = option
  harmony.value = Math.max(0, Math.min(100, harmony.value + option.harmonyChange))

  if (option.resolvesConflict) {
    resolved.value++
    logEvent('Conflict resolved successfully', 'positive', CheckCircleIcon)
  } else {
    logEvent('Conflict remains unresolved', 'negative', ExclamationTriangleIcon)
  }

  if (option.createsFestring) {
    festering.value++
    logEvent('New tensions created', 'negative', FireIcon)
  }
}

const nextScenario = () => {
  currentScenarioIndex.value = (currentScenarioIndex.value + 1) % scenarios.length
  selectedOption.value = null
  logEvent(`New scenario: ${currentScenario.value.title}`, 'neutral', ArrowPathIcon)
}

const reset = () => {
  currentScenarioIndex.value = 0
  selectedOption.value = null
  harmony.value = 100
  resolved.value = 0
  festering.value = 0
  events.value = []
  logEvent('Conflict simulator reset', 'neutral', ArrowPathIcon)
}

const logEvent = (message: string, type: string, icon: any) => {
  events.value.unshift({ message, type, icon })
  if (events.value.length > 20) events.value.pop()
}

// Initialize
logEvent('Conflict simulator ready', 'neutral', ArrowPathIcon)
</script>

<style scoped>
.proposal-card {
  @apply bg-dark-700 p-4 rounded-lg mb-4;
}

.proposal-title {
  @apply font-bold text-lg mb-2 text-orange-400;
}

.option-btn {
  @apply w-full flex items-center gap-3 p-3 bg-dark-900 rounded text-left;
  @apply hover:bg-dark-800 transition-colors text-sm;
}

.option-btn.selected {
  @apply bg-cyan-900 border border-cyan-400;
}

.stat-card {
  @apply bg-dark-700 p-3 rounded text-center;
}

.stat-value {
  @apply text-xl font-bold mb-1;
}

.stat-label {
  @apply text-xs text-gray-500 uppercase;
}

.controls-row {
  @apply flex gap-2 mb-4;
}

.btn-action {
  @apply flex-1 px-3 py-2 bg-dark-700 rounded text-xs sm:text-sm;
  @apply hover:bg-dark-600 transition-colors;
  @apply flex items-center justify-center;
}

.event-log {
  @apply bg-dark-900 rounded p-3 mb-4 max-h-32 overflow-y-auto;
}

.log-entry {
  @apply text-xs py-1 border-b border-gray-800 last:border-0 flex items-center;
}

.log-entry.positive { @apply text-cyan-400; }
.log-entry.negative { @apply text-red-400; }
.log-entry.neutral { @apply text-yellow-400; }

.conflict-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-4 mb-6;
}

.conflict-card {
  @apply p-4 rounded-lg;
}

.conflict-card.essential {
  @apply bg-gradient-to-br from-orange-900/20 to-dark-700 border border-orange-800;
}

.conflict-card.inessential {
  @apply bg-gradient-to-br from-red-900/20 to-dark-700 border border-red-800;
}

.conflict-card h4 {
  @apply font-bold text-sm mb-2;
}

.conflict-card ul {
  @apply list-disc list-inside;
}

.strategy-list {
  @apply space-y-3;
}

.strategy-item {
  @apply flex gap-3 items-start bg-dark-700 p-3 rounded;
}

.strategy-item strong {
  @apply text-sm text-gray-200;
}

.strategy-item div {
  @apply text-xs text-gray-400;
}
</style>