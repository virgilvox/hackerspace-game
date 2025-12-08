<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="award" :size="18" />
          <span>BEST PRACTICES</span>
        </div>
        <h2 class="chapter-title">Long-term Sustainability</h2>
      </div>

      <div class="content">
        <p>
          Building a hackerspace that lasts requires more than enthusiasm.
          These <span class="highlight">proven practices</span> help communities
          thrive for years and decades.
        </p>

        <div class="practices-categories">
          <div class="category-tabs">
            <button
              v-for="category in categories"
              :key="category.id"
              class="category-tab"
              :class="{ active: activeCategory === category.id }"
              @click="activeCategory = category.id"
            >
              <Icon :name="category.icon" :size="16" />
              {{ category.name }}
            </button>
          </div>

          <div class="practices-list">
            <div
              v-for="practice in filteredPractices"
              :key="practice.id"
              class="practice-item"
            >
              <div class="practice-header">
                <Icon :name="practice.icon" :size="20" />
                <h3>{{ practice.title }}</h3>
              </div>
              <p>{{ practice.description }}</p>
              <div class="practice-details">
                <div class="why-section">
                  <strong>Why it matters:</strong>
                  <span>{{ practice.why }}</span>
                </div>
                <div class="how-section">
                  <strong>How to implement:</strong>
                  <span>{{ practice.how }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="sustainability-principles">
          <div class="principles-header">
            <Icon name="sparkles" :size="18" />
            <span>Core Principles</span>
          </div>
          <div class="principles-grid">
            <div class="principle">
              <strong>Systems over Heroes</strong>
              <p>Build processes that work without depending on any one person's unlimited time.</p>
            </div>
            <div class="principle">
              <strong>Culture of Documentation</strong>
              <p>Write things down so knowledge doesn't walk out the door when people leave.</p>
            </div>
            <div class="principle">
              <strong>Financial Discipline</strong>
              <p>Know your numbers, plan for equipment replacement, and avoid financial surprises.</p>
            </div>
            <div class="principle">
              <strong>Intentional Growth</strong>
              <p>Scale thoughtfully rather than just adding members as fast as possible.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Practice {
  id: string
  title: string
  icon: string
  category: string
  description: string
  why: string
  how: string
}

interface Category {
  id: string
  name: string
  icon: string
}

const activeCategory = ref('financial')

const categories: Category[] = [
  { id: 'financial', name: 'Financial', icon: 'trending-up' },
  { id: 'governance', name: 'Governance', icon: 'users' },
  { id: 'operations', name: 'Operations', icon: 'settings-2' },
  { id: 'community', name: 'Community', icon: 'heart' }
]

const practices: Practice[] = [
  // Financial
  {
    id: 'emergency-fund',
    title: 'Emergency Fund',
    icon: 'shield',
    category: 'financial',
    description: 'Maintain 3-6 months of operating expenses in reserve.',
    why: 'Unexpected expenses or membership drops can kill a space without financial cushion.',
    how: 'Set aside a percentage of income monthly. Start small but be consistent. Keep in separate account.'
  },
  {
    id: 'diverse-revenue',
    title: 'Diverse Revenue Streams',
    icon: 'layers',
    category: 'financial',
    description: 'Multiple income sources reduce dependence on membership dues alone.',
    why: 'Membership can be volatile. Additional revenue provides stability and growth capital.',
    how: 'Classes, events, consulting, retail, tool rental. Start with one additional stream, then expand.'
  },
  {
    id: 'transparent-finances',
    title: 'Financial Transparency',
    icon: 'eye',
    category: 'financial',
    description: 'Regular, clear financial reporting to membership.',
    why: 'Trust requires transparency. Members invest more when they understand the finances.',
    how: 'Monthly financial reports, annual budget meetings, clear expense policies.'
  },

  // Governance
  {
    id: 'leadership-pipeline',
    title: 'Leadership Development',
    icon: 'user-plus',
    category: 'governance',
    description: 'Actively develop new leaders instead of relying on founders.',
    why: 'Founder dependency is the biggest risk to long-term sustainability.',
    how: 'Mentorship programs, shared responsibilities, explicit succession planning, leadership training.'
  },
  {
    id: 'decision-processes',
    title: 'Clear Decision Processes',
    icon: 'vote',
    category: 'governance',
    description: 'Everyone knows how decisions get made and by whom.',
    why: 'Unclear authority creates conflicts and prevents effective action.',
    how: 'Document authority levels, decision-making procedures, and escalation paths.'
  },

  // Operations
  {
    id: 'equipment-lifecycle',
    title: 'Equipment Lifecycle Planning',
    icon: 'package',
    category: 'operations',
    description: 'Plan for maintenance, replacement, and upgrades of major equipment.',
    why: 'Tool failures can cripple operations and membership satisfaction.',
    how: 'Maintenance schedules, replacement funds, vendor relationships, user training programs.'
  },
  {
    id: 'knowledge-management',
    title: 'Knowledge Management',
    icon: 'book-open',
    category: 'operations',
    description: 'Systematic capture and sharing of institutional knowledge.',
    why: 'Prevents knowledge loss when key people leave or become less active.',
    how: 'Wiki systems, video tutorials, documented procedures, regular knowledge transfer sessions.'
  },

  // Community
  {
    id: 'onboarding-system',
    title: 'Structured Onboarding',
    icon: 'sprout',
    category: 'community',
    description: 'Consistent process for integrating new members into the community.',
    why: 'Good onboarding improves retention and reduces cultural friction.',
    how: 'Orientation sessions, buddy systems, progressive access levels, cultural education.'
  },
  {
    id: 'conflict-resolution',
    title: 'Conflict Resolution System',
    icon: 'handshake',
    category: 'community',
    description: 'Established procedures for addressing interpersonal conflicts.',
    why: 'Unresolved conflicts drive away members and poison community culture.',
    how: 'Clear escalation procedures, trained mediators, restorative justice principles, removal processes.'
  }
]

const filteredPractices = computed(() => {
  return practices.filter(practice => practice.category === activeCategory.value)
})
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

.category-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.category-tab {
  background: var(--bg-elevated);
  border: none;
  color: var(--text-dim);
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  gap: 6px;
}

.category-tab:hover,
.category-tab.active {
  background: var(--accent);
  color: var(--bg);
}

.practices-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 20px;
}

.practice-item {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
  border-left: 4px solid var(--accent);
}

.practice-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.practice-header h3 {
  margin: 0;
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent);
}

.practice-item p {
  margin-bottom: 12px;
  font-size: 0.88rem;
  line-height: 1.6;
}

.practice-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.why-section,
.how-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.why-section strong,
.how-section strong {
  color: var(--accent);
  font-size: 0.8rem;
  font-family: 'Space Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.why-section span,
.how-section span {
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.5;
}

.sustainability-principles {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid var(--accent);
}

.principles-header {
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

.principles-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.principle {
  background: var(--bg-elevated);
  padding: 16px;
  border-radius: 6px;
}

.principle strong {
  display: block;
  color: var(--accent);
  margin-bottom: 6px;
  font-size: 0.85rem;
}

.principle p {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  line-height: 1.5;
}

@media (max-width: 600px) {
  .category-tabs {
    flex-direction: column;
  }

  .category-tab {
    justify-content: center;
  }

  .principles-grid {
    grid-template-columns: 1fr;
  }
}
</style>
