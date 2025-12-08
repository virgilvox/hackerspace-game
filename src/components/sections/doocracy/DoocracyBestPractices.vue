<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="clipboard-list" :size="18" />
          <span>BEST PRACTICES</span>
        </div>
        <h2 class="chapter-title">Making Do-ocracy Work</h2>
      </div>

      <div class="content">
        <p>
          Do-ocracy works great until it doesn't. Here's how to <span class="highlight">prevent
          common pitfalls</span> and build a sustainable culture of getting things done.
        </p>

        <div class="practices-grid">
          <div
            v-for="practice in practices"
            :key="practice.id"
            class="practice-card"
            :class="practice.category"
          >
            <div class="practice-icon">
              <Icon :name="practice.icon" :size="20" />
            </div>
            <div class="practice-content">
              <h3>{{ practice.title }}</h3>
              <p>{{ practice.description }}</p>
              <div class="practice-tips">
                <div
                  v-for="tip in practice.tips"
                  :key="tip"
                  class="tip"
                >
                  <Icon name="arrow-right" :size="14" />
                  <span>{{ tip }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="warning-box">
          <div class="warning-header">
            <Icon name="alert-triangle" :size="18" />
            <span>Common Failure Modes</span>
          </div>
          <div class="warning-grid">
            <div
              v-for="warning in warnings"
              :key="warning.id"
              class="warning-item"
            >
              <strong>{{ warning.problem }}</strong>
              <span>{{ warning.solution }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/ui/Icon.vue'

interface Practice {
  id: string
  title: string
  description: string
  icon: string
  category: 'do' | 'dont' | 'structure'
  tips: string[]
}

interface Warning {
  id: string
  problem: string
  solution: string
}

const practices: Practice[] = [
  {
    id: 'document-decisions',
    title: 'Document Decisions',
    description: 'Record who\'s responsible for what, and why decisions were made.',
    icon: 'book-open',
    category: 'structure',
    tips: [
      'Use a shared wiki or Google Doc',
      'Include reasoning, not just outcomes',
      'Make it searchable and easy to update'
    ]
  },
  {
    id: 'rotation-system',
    title: 'Enable Graceful Transitions',
    description: 'Make it easy for people to hand off responsibilities.',
    icon: 'refresh-cw',
    category: 'structure',
    tips: [
      'Create handoff documentation templates',
      'Have monthly "stewardship review" meetings',
      'Celebrate people stepping down, not just up'
    ]
  },
  {
    id: 'onboard-newbies',
    title: 'Active Newcomer Integration',
    description: 'Don\'t let do-ocracy become a closed circle of established members.',
    icon: 'user-plus',
    category: 'do',
    tips: [
      'Pair newcomers with mentors',
      'Create "good first projects" lists',
      'Explicitly invite participation in decisions'
    ]
  },
  {
    id: 'scope-authority',
    title: 'Scope Authority Clearly',
    description: 'Be explicit about what level of decisions someone can make.',
    icon: 'circle',
    category: 'structure',
    tips: [
      'Small changes: just do it',
      'Medium changes: announce before doing',
      'Major changes: get consensus first'
    ]
  },
  {
    id: 'avoid-burnout',
    title: 'Prevent Hero Syndrome',
    description: 'Don\'t let critical functions depend on one person\'s unlimited time.',
    icon: 'heart',
    category: 'do',
    tips: [
      'Actively recruit co-maintainers',
      'Build systems that work without heroes',
      'Recognize and reward sustainable contributions'
    ]
  },
  {
    id: 'bias-transparency',
    title: 'Make Bias Toward Action Visible',
    description: 'Announce what you\'re going to do before you do it.',
    icon: 'eye',
    category: 'do',
    tips: [
      'Post intentions on mailing lists',
      'Use "lazy consensus" - object or it happens',
      'Give reasonable time for feedback'
    ]
  }
]

const warnings: Warning[] = [
  {
    id: 'clique',
    problem: 'Insider cliques form',
    solution: 'Actively recruit outsiders and rotate meeting times'
  },
  {
    id: 'burnout',
    problem: 'Key people burn out',
    solution: 'Force documentation and find co-maintainers early'
  },
  {
    id: 'drift',
    problem: 'Mission drift from original values',
    solution: 'Regular "why are we here?" discussions'
  },
  {
    id: 'paralysis',
    problem: 'Analysis paralysis on big decisions',
    solution: 'Set explicit deadlines for decision-making'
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

.practices-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin: 16px 0;
}

.practice-card {
  background: var(--bg-elevated);
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid var(--accent);
  transition: all 0.2s;
}

.practice-card.do {
  border-left-color: var(--accent);
}

.practice-card.dont {
  border-left-color: var(--accent-red);
}

.practice-card.structure {
  border-left-color: var(--accent-yellow);
}

.practice-card:hover {
  transform: translateY(-2px);
}

.practice-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  margin-bottom: 12px;
}

.practice-content h3 {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent);
  margin-bottom: 8px;
}

.practice-content p {
  font-size: 0.85rem;
  color: var(--text-dim);
  margin-bottom: 12px;
  line-height: 1.5;
}

.practice-tips {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tip {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-dim);
}

.warning-box {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
  border-left: 4px solid var(--accent-red);
}

.warning-header {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent-red);
  margin-bottom: 16px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.warning-grid {
  display: grid;
  gap: 12px;
}

.warning-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  background: var(--bg-elevated);
  border-radius: 6px;
}

.warning-item strong {
  color: var(--accent-red);
  font-size: 0.85rem;
}

.warning-item span {
  color: var(--text-dim);
  font-size: 0.8rem;
}

@media (max-width: 600px) {
  .practices-grid {
    grid-template-columns: 1fr;
  }
}
</style>
