<template>
  <section class="view failures-view">
    <div class="view-content">
      <h3 class="section-title">When Resolution Fails</h3>

      <div class="failure-timeline">
        <div
          v-for="(event, i) in timeline"
          :key="i"
          class="timeline-event"
          :class="{ active: currentEvent >= i }"
          @click="setEvent(i)"
        >
          <div class="event-marker">
            <Icon :name="event.icon" :size="20" />
          </div>
          <div class="event-content">
            <h4>{{ event.title }}</h4>
            <p>{{ event.desc }}</p>
            <div class="event-impact" v-if="currentEvent === i">
              <strong>Impact:</strong> {{ event.impact }}
            </div>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat">
          <span class="stat-value">{{ membersLost }}%</span>
          <span class="stat-label">Members lost</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ trustEroded }}%</span>
          <span class="stat-label">Trust eroded</span>
        </div>
        <div class="stat">
          <span class="stat-value">{{ monthsRecovery }}</span>
          <span class="stat-label">Months to recover</span>
        </div>
      </div>

      <div class="lesson-box">
        <Icon name="book-open" :size="20" />
        <div>
          <h4>Hard-Won Lessons</h4>
          <ul>
            <li>Some conflicts can't be resolved, only managed</li>
            <li>Sometimes the best solution is peaceful separation</li>
            <li>Unresolved conflicts poison everything they touch</li>
            <li>It's better to lose a member than lose the community</li>
          </ul>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Prevention tactics</span>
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

const currentEvent = ref(0)

const timeline = [
  {
    icon: 'message-square',
    title: 'Failed mediation',
    desc: 'Both sides refuse to compromise',
    impact: 'Positions harden, conflict deepens'
  },
  {
    icon: 'users',
    title: 'Community splits',
    desc: 'Members forced to choose sides',
    impact: 'Projects stall, collaboration stops'
  },
  {
    icon: 'user-x',
    title: 'Key members leave',
    desc: 'Exhausted by drama, builders exit',
    impact: 'Loss of skills, knowledge, and energy'
  },
  {
    icon: 'trending-down',
    title: 'Death spiral',
    desc: 'Negativity drives more exits',
    impact: 'Community becomes toxic echo chamber'
  },
  {
    icon: 'x-circle',
    title: 'Space closes',
    desc: 'Too few members to sustain',
    impact: 'Years of work destroyed'
  }
]

const membersLost = computed(() => Math.min(currentEvent.value * 20, 80))
const trustEroded = computed(() => Math.min(currentEvent.value * 25, 95))
const monthsRecovery = computed(() => Math.max(currentEvent.value * 6, 6))

const setEvent = (index: number) => {
  currentEvent.value = index
}

const proceed = () => {
  emit('next')
}

onMounted(() => {
  // Animate through timeline
  const animate = setInterval(() => {
    if (currentEvent.value < timeline.length - 1) {
      currentEvent.value++
    } else {
      clearInterval(animate)
    }
  }, 1500)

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
  color: var(--accent-red);
  text-align: center;
  margin-bottom: 32px;
}

.failure-timeline {
  position: relative;
  margin-bottom: 32px;
  padding-left: 40px;
}

.failure-timeline::before {
  content: '';
  position: absolute;
  left: 19px;
  top: 20px;
  bottom: 20px;
  width: 2px;
  background: var(--border);
}

.timeline-event {
  position: relative;
  margin-bottom: 24px;
  cursor: pointer;
  opacity: 0.5;
  transition: all 0.3s;
}

.timeline-event.active {
  opacity: 1;
}

.event-marker {
  position: absolute;
  left: -40px;
  width: 40px;
  height: 40px;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.timeline-event.active .event-marker {
  background: var(--accent-red);
  border-color: var(--accent-red);
  color: var(--bg);
}

.event-content {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 8px;
  padding: 16px;
  transition: all 0.3s;
}

.timeline-event.active .event-content {
  border-color: var(--accent-red);
}

.event-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0 0 8px 0;
}

.event-content p {
  margin: 0;
  color: var(--text-dim);
  font-size: 0.9rem;
}

.event-impact {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 0.85rem;
  color: var(--accent-red);
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}

.stat {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 16px;
  text-align: center;
}

.stat-value {
  display: block;
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent-red);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.8rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.lesson-box {
  background: rgba(239, 71, 111, 0.1);
  border: 2px solid rgba(239, 71, 111, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  gap: 16px;
}

.lesson-box h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent-red);
  margin: 0 0 12px 0;
}

.lesson-box ul {
  margin: 0;
  padding-left: 20px;
}

.lesson-box li {
  margin: 8px 0;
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

@media (max-width: 600px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>