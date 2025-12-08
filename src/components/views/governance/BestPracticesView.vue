<template>
  <section class="view practices-view">
    <div class="view-content">
      <h3 class="section-title">Governance Best Practices</h3>

      <div class="practices-grid">
        <div
          v-for="(practice, i) in practices"
          :key="i"
          class="practice-card"
          :style="{ animationDelay: i * 0.1 + 's' }"
        >
          <div class="practice-icon">
            <Icon :name="practice.icon" :size="32" />
          </div>
          <h4>{{ practice.title }}</h4>
          <p>{{ practice.desc }}</p>
          <div class="practice-tip">
            <Icon name="lightbulb" :size="14" />
            <span>{{ practice.tip }}</span>
          </div>
        </div>
      </div>

      <div class="governance-checklist">
        <h4>Healthy Governance Checklist</h4>
        <div class="checklist-item" v-for="item in checklist" :key="item">
          <Icon name="check-square" :size="18" />
          <span>{{ item }}</span>
        </div>
      </div>

      <div class="final-wisdom">
        <Icon name="star" :size="20" />
        <p>
          <strong>Final Wisdom:</strong> No governance model is perfect. The best model
          is the one your community will actually follow, that evolves with your needs,
          and that includes a way to change itself.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Next Chapter: Lifecycle</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const practices = [
  {
    icon: 'file-text',
    title: 'Write It Down',
    desc: 'Document your governance model, decision processes, and meeting formats.',
    tip: 'If it\'s not written, it doesn\'t exist'
  },
  {
    icon: 'clock',
    title: 'Time Limits',
    desc: 'Set maximum terms for positions and mandatory rotation schedules.',
    tip: 'Prevent burnout and power concentration'
  },
  {
    icon: 'users',
    title: 'Quorum Rules',
    desc: 'Define minimum participation for valid decisions.',
    tip: 'Avoid "whoever shows up decides"'
  },
  {
    icon: 'shield',
    title: 'Conflict Process',
    desc: 'Have a clear, written process for handling disputes.',
    tip: 'You\'ll need it before you think you will'
  },
  {
    icon: 'refresh-cw',
    title: 'Regular Reviews',
    desc: 'Schedule governance reviews every 6-12 months.',
    tip: 'What worked at 10 members won\'t work at 100'
  },
  {
    icon: 'key',
    title: 'Succession Planning',
    desc: 'Document how leadership transitions happen.',
    tip: 'Bus factor applies to communities too'
  }
]

const checklist = [
  'Can a new member understand how decisions are made?',
  'Is there a way to change the governance model itself?',
  'Do you have a process for emergency decisions?',
  'Are responsibilities clearly defined and distributed?',
  'Is there a path for new members to gain influence?',
  'Can the system function if key people leave?'
]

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
  max-width: 800px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 40px;
}

.practices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.practice-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.practice-icon {
  width: 64px;
  height: 64px;
  margin-bottom: 16px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
}

.practice-card h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0 0 12px 0;
}

.practice-card p {
  margin: 0 0 16px 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text);
}

.practice-tip {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px;
  background: rgba(0, 212, 170, 0.1);
  border-radius: 6px;
}

.practice-tip span {
  font-size: 0.85rem;
  font-style: italic;
  color: var(--accent);
}

.governance-checklist {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.governance-checklist h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent);
  margin: 0 0 20px 0;
}

.checklist-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 12px 0;
}

.checklist-item span {
  line-height: 1.5;
}

.final-wisdom {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.final-wisdom p {
  margin: 0;
  line-height: 1.6;
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 20px 40px;
  font-size: 1rem;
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
  box-shadow: 0 10px 30px rgba(0,212,170,0.3);
}

@media (max-width: 600px) {
  .practices-grid {
    grid-template-columns: 1fr;
  }
}
</style>