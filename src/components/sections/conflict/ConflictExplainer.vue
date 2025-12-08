<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 5</span>
        </div>
        <h2 class="chapter-title">Understanding Conflict</h2>
      </div>

      <div class="content">
        <p>
          Not all conflict is bad. In fact, some conflict is <span class="highlight">essential</span>
          for healthy communities. The trick is telling the difference between productive
          disagreement and destructive drama.
        </p>

        <div class="conflict-types">
          <div class="type-selector">
            <button
              v-for="type in conflictTypes"
              :key="type.id"
              class="type-button"
              :class="[type.category, { active: selectedType?.id === type.id }]"
              @click="selectedType = type"
            >
              <Icon :name="type.icon" :size="18" />
              <span>{{ type.name }}</span>
            </button>
          </div>

          <div class="type-detail" v-if="selectedType">
            <div class="detail-header" :class="selectedType.category">
              <Icon :name="selectedType.icon" :size="20" />
              <div class="header-info">
                <h3>{{ selectedType.name }}</h3>
                <div class="type-badge" :class="selectedType.category">
                  {{ selectedType.category === 'essential' ? 'Essential' : 'Inessential' }}
                </div>
              </div>
            </div>

            <p class="type-description">{{ selectedType.description }}</p>

            <div class="type-examples">
              <h4>Examples:</h4>
              <ul>
                <li v-for="example in selectedType.examples" :key="example">{{ example }}</li>
              </ul>
            </div>

            <div class="type-approach">
              <h4>How to Handle:</h4>
              <p>{{ selectedType.approach }}</p>
            </div>

            <div class="type-warning" v-if="selectedType.warning">
              <Icon name="alert-triangle" :size="16" />
              <strong>Watch Out:</strong> {{ selectedType.warning }}
            </div>
          </div>

          <div class="type-detail placeholder" v-else>
            <div class="detail-header">
              <Icon name="zap" :size="20" />
              <div class="header-info">
                <h3>Select a conflict type</h3>
                <div class="type-badge">Learn More</div>
              </div>
            </div>
            <p>
              Choose an option above to learn about different types of conflict and
              how to handle them effectively in your hackerspace community.
            </p>
          </div>
        </div>

        <div class="conflict-framework">
          <div class="framework-header">
            <Icon name="lightbulb" :size="18" />
            <span>The Conflict Framework</span>
          </div>

          <div class="framework-grid">
            <div class="framework-item">
              <strong>1. Identify the Type</strong>
              <p>Is this about values, methods, or personalities? Essential conflicts are about mission-critical decisions.</p>
            </div>
            <div class="framework-item">
              <strong>2. Check the Participants</strong>
              <p>Are the people involved actually affected by the outcome? Or are they just arguing to argue?</p>
            </div>
            <div class="framework-item">
              <strong>3. Look for the Pattern</strong>
              <p>Does this person always create drama? Or is this a rare disagreement from normally cooperative people?</p>
            </div>
            <div class="framework-item">
              <strong>4. Consider the Timing</strong>
              <p>Some conflicts are worth having now, others should wait. Don't fight about future problems.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface ConflictType {
  id: string
  name: string
  icon: string
  category: 'essential' | 'inessential'
  description: string
  examples: string[]
  approach: string
  warning?: string
}

const selectedType = ref<ConflictType | null>(null)

const conflictTypes: ConflictType[] = [
  {
    id: 'mission-values',
    name: 'Mission & Values',
    icon: 'flag',
    category: 'essential',
    description: 'Disagreements about the fundamental purpose and principles of the community.',
    examples: [
      'Should we allow commercial use of the space?',
      'Do we prioritize education or project completion?',
      'How open should our community be to newcomers?'
    ],
    approach: 'These need to be resolved through inclusive discussion. Take time to really understand different perspectives. Document the decision and reasoning.',
    warning: 'Don\'t rush these decisions or dismiss concerns. Unresolved values conflicts poison everything else.'
  },
  {
    id: 'resource-allocation',
    name: 'Resource Allocation',
    icon: 'package',
    category: 'essential',
    description: 'Disputes over how to use limited space, money, or equipment.',
    examples: [
      'Should we buy a laser cutter or improve the woodshop?',
      'How much space should each area get?',
      'Who gets to use popular equipment during peak hours?'
    ],
    approach: 'Use data and clear criteria. Consider trial periods. Make sure decisions can be revisited if circumstances change.',
    warning: 'Resource conflicts often hide deeper disagreements about priorities and values.'
  },
  {
    id: 'standards-safety',
    name: 'Standards & Safety',
    icon: 'shield',
    category: 'essential',
    description: 'Conflicts about rules, procedures, and safety requirements.',
    examples: [
      'What safety training should be required?',
      'How clean does the space need to be?',
      'Should we have formal procedures or informal norms?'
    ],
    approach: 'Safety always wins. For other standards, balance ease of compliance with effectiveness. Get input from people who actually do the work.',
    warning: 'Don\'t compromise on safety for convenience. But also don\'t create bureaucracy that kills creativity.'
  },
  {
    id: 'personality-clashes',
    name: 'Personality Clashes',
    icon: 'frown',
    category: 'inessential',
    description: 'Personal disputes that aren\'t actually about the issues at hand.',
    examples: [
      'Two people who just don\'t like each other\'s communication style',
      'Arguments that are really about past grudges',
      'Conflicts driven by ego rather than substance'
    ],
    approach: 'Don\'t take sides. Focus on behavior, not personalities. Sometimes people just need to agree to work in different areas.',
    warning: 'These can escalate quickly and drag in other people. Address the behavior, not the person.'
  },
  {
    id: 'bikeshedding',
    name: 'Bikeshedding',
    icon: 'message-circle',
    category: 'inessential',
    description: 'Endless debate about trivial decisions while important issues get ignored.',
    examples: [
      'What color to paint the walls (while the roof is leaking)',
      'Debating logo fonts for hours',
      'Perfect meeting procedures while no one shows up'
    ],
    approach: 'Set time limits on discussions. Use "good enough" criteria. Delegate trivial decisions to whoever cares most.',
    warning: 'This often signals people feel powerless about real issues and are displacing that onto things they can control.'
  },
  {
    id: 'drama-stirring',
    name: 'Drama Stirring',
    icon: 'flame',
    category: 'inessential',
    description: 'Conflict created for its own sake, often by people who thrive on chaos.',
    examples: [
      'Bringing up resolved issues repeatedly',
      'Making mountains out of molehills',
      'Creating conflict between other people'
    ],
    approach: 'Don\'t engage. Document patterns. If it\'s persistent and damaging, consider removal from the community.',
    warning: 'Drama stirrers often present themselves as the reasonable voice of concern. Look at patterns, not individual incidents.'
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

.type-selector {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.type-button {
  background: var(--bg-elevated);
  border: none;
  color: var(--text-dim);
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
  border: 2px solid transparent;
}

.type-button span {
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.type-button.essential {
  border-color: transparent;
}

.type-button.essential:hover,
.type-button.essential.active {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--bg);
}

.type-button.inessential {
  border-color: transparent;
}

.type-button.inessential:hover,
.type-button.inessential.active {
  border-color: var(--accent-red);
  background: var(--accent-red);
  color: var(--text);
}

.type-detail {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
}

.type-detail.placeholder {
  border-left: 4px solid var(--accent);
}

.type-detail:not(.placeholder).essential {
  border-left: 4px solid var(--accent);
}

.type-detail:not(.placeholder).inessential {
  border-left: 4px solid var(--accent-red);
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.detail-header.essential {
  color: var(--accent);
}

.detail-header.inessential {
  color: var(--accent-red);
}

.header-info h3 {
  margin: 0;
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: inherit;
}

.type-badge {
  font-size: 0.7rem;
  font-family: 'Space Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}

.type-badge.essential {
  color: var(--accent);
}

.type-badge.inessential {
  color: var(--accent-red);
}

.type-description {
  margin-bottom: 16px;
  font-size: 0.88rem;
  line-height: 1.6;
}

.type-examples h4,
.type-approach h4 {
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  color: var(--accent);
  margin: 0 0 8px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.type-examples {
  margin-bottom: 16px;
}

.type-examples ul {
  margin: 0;
  padding-left: 16px;
  list-style: none;
}

.type-examples li {
  position: relative;
  padding: 4px 0;
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.5;
}

.type-examples li::before {
  content: '•';
  position: absolute;
  left: -16px;
  color: var(--accent);
}

.type-approach {
  margin-bottom: 16px;
}

.type-approach p {
  font-size: 0.85rem;
  color: var(--text-dim);
  margin: 0;
  line-height: 1.6;
}

.type-warning {
  background: var(--bg);
  padding: 12px;
  border-radius: 6px;
  border-left: 3px solid var(--accent-red);
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.5;
}

.type-warning strong {
  color: var(--accent-red);
}

.conflict-framework {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid var(--accent);
}

.framework-header {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 16px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.framework-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.framework-item {
  background: var(--bg-elevated);
  padding: 16px;
  border-radius: 6px;
}

.framework-item strong {
  display: block;
  color: var(--accent);
  margin-bottom: 6px;
  font-size: 0.85rem;
}

.framework-item p {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  line-height: 1.5;
}

@media (max-width: 600px) {
  .type-selector {
    grid-template-columns: repeat(2, 1fr);
  }

  .framework-grid {
    grid-template-columns: 1fr;
  }
}
</style>
