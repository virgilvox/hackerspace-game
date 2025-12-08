<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="shield-question" :size="18" />
          <span>SOLUTIONS</span>
        </div>
        <h2 class="chapter-title">Practical Conflict Resolution</h2>
      </div>

      <div class="content">
        <p>
          When conflicts arise, having a <span class="highlight">toolkit of strategies</span>
          prevents small disagreements from destroying communities.
        </p>

        <div class="solutions-grid">
          <div
            v-for="solution in solutions"
            :key="solution.id"
            class="solution-card"
            :class="solution.complexity"
          >
            <div class="solution-header">
              <Icon :name="solution.icon" :size="20" />
              <div class="solution-info">
                <h3>{{ solution.name }}</h3>
                <div class="complexity-badge" :class="solution.complexity">
                  {{ solution.complexity }}
                </div>
              </div>
            </div>
            <p>{{ solution.description }}</p>
            <div class="when-to-use">
              <strong>Best for:</strong> {{ solution.bestFor }}
            </div>
            <div class="steps">
              <strong>Steps:</strong>
              <ol>
                <li v-for="step in solution.steps" :key="step">{{ step }}</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/ui/Icon.vue'

interface Solution {
  id: string
  name: string
  icon: string
  complexity: 'simple' | 'moderate' | 'complex'
  description: string
  bestFor: string
  steps: string[]
}

const solutions: Solution[] = [
  {
    id: 'direct-conversation',
    name: 'Direct Conversation',
    icon: 'message-circle',
    complexity: 'simple',
    description: 'Private, honest discussion between the parties involved.',
    bestFor: 'Misunderstandings, minor disagreements between reasonable people',
    steps: [
      'Approach the person privately',
      'Use "I" statements, not accusations',
      'Focus on specific behaviors, not personality',
      'Listen to understand, not to win'
    ]
  },
  {
    id: 'facilitated-discussion',
    name: 'Facilitated Discussion',
    icon: 'users',
    complexity: 'moderate',
    description: 'Structured conversation with a neutral third party guiding the process.',
    bestFor: 'When emotions are high or direct conversation has failed',
    steps: [
      'Find a trusted neutral facilitator',
      'Set ground rules (no interrupting, focus on issues)',
      'Each party states their perspective',
      'Work together toward mutual understanding'
    ]
  },
  {
    id: 'process-change',
    name: 'Process Change',
    icon: 'settings-2',
    complexity: 'moderate',
    description: 'Modify systems or procedures that create recurring conflicts.',
    bestFor: 'Structural problems that affect multiple people over time',
    steps: [
      'Identify the root cause in systems',
      'Design new process with stakeholder input',
      'Test changes on small scale first',
      'Adjust based on feedback'
    ]
  },
  {
    id: 'separation',
    name: 'Constructive Separation',
    icon: 'git-branch',
    complexity: 'simple',
    description: 'Give people space to work in different areas or at different times.',
    bestFor: 'Personality conflicts that don\'t affect core values',
    steps: [
      'Acknowledge the conflict openly',
      'Assign different responsibilities',
      'Minimize required interactions',
      'Focus on shared goals where possible'
    ]
  },
  {
    id: 'formal-resolution',
    name: 'Formal Resolution Process',
    icon: 'clipboard-list',
    complexity: 'complex',
    description: 'Community-wide process with clear steps and consequences.',
    bestFor: 'Serious violations of community values or repeated problems',
    steps: [
      'Document the issue and attempts to resolve',
      'Follow established community procedures',
      'Include community input if appropriate',
      'Implement decision with clear timeline'
    ]
  },
  {
    id: 'removal',
    name: 'Community Removal',
    icon: 'ban',
    complexity: 'complex',
    description: 'Last resort: removing someone from the community.',
    bestFor: 'Serious safety issues or irreparable harm to community',
    steps: [
      'Exhaust other options first',
      'Follow due process requirements',
      'Document reasoning clearly',
      'Support affected community members'
    ]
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

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 16px 0;
}

.solution-card {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
  transition: all 0.2s;
}

.solution-card.simple {
  border-left: 4px solid var(--accent);
}

.solution-card.moderate {
  border-left: 4px solid var(--accent-yellow);
}

.solution-card.complex {
  border-left: 4px solid var(--accent-red);
}

.solution-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.solution-info h3 {
  margin: 0;
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent);
}

.complexity-badge {
  font-size: 0.7rem;
  font-family: 'Space Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}

.complexity-badge.simple {
  color: var(--accent);
}

.complexity-badge.moderate {
  color: var(--accent-yellow);
}

.complexity-badge.complex {
  color: var(--accent-red);
}

.when-to-use {
  margin: 12px 0;
  padding: 8px;
  background: var(--bg);
  border-radius: 4px;
  font-size: 0.85rem;
}

.when-to-use strong {
  color: var(--accent);
  font-size: 0.8rem;
}

.steps {
  margin-top: 12px;
}

.steps strong {
  color: var(--accent);
  font-size: 0.8rem;
  display: block;
  margin-bottom: 6px;
}

.steps ol {
  margin: 0;
  padding-left: 16px;
}

.steps li {
  font-size: 0.8rem;
  color: var(--text-dim);
  line-height: 1.5;
  margin: 4px 0;
}

@media (max-width: 600px) {
  .solutions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
