<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="network" :size="18" />
          <span>PATTERNS</span>
        </div>
        <h2 class="chapter-title">Trust Patterns in Communities</h2>
      </div>

      <div class="content">
        <p>
          Trust doesn't just grow—it forms <span class="highlight">patterns</span> that
          determine how decisions get made and who has influence. Recognizing these
          patterns helps you navigate and shape community dynamics.
        </p>

        <div class="patterns-section">
          <div class="patterns-tabs">
            <button
              v-for="category in categories"
              :key="category.id"
              class="tab"
              :class="{ active: activeCategory === category.id }"
              @click="activeCategory = category.id"
            >
              <Icon :name="category.icon" :size="16" />
              {{ category.name }}
            </button>
          </div>

          <div class="patterns-content">
            <div
              v-for="pattern in filteredPatterns"
              :key="pattern.id"
              class="pattern-card"
              :class="pattern.health"
            >
              <div class="pattern-header">
                <div class="pattern-icon">
                  <Icon :name="pattern.icon" :size="20" />
                </div>
                <div class="pattern-info">
                  <h3>{{ pattern.name }}</h3>
                  <div class="pattern-health" :class="pattern.health">
                    {{ pattern.health === 'healthy' ? 'Healthy' : pattern.health === 'warning' ? 'Warning' : 'Toxic' }}
                  </div>
                </div>
              </div>

              <p class="pattern-description">{{ pattern.description }}</p>

              <div class="pattern-details">
                <div class="detail-section">
                  <strong>How it Forms:</strong>
                  <span>{{ pattern.formation }}</span>
                </div>

                <div class="detail-section">
                  <strong>Impact:</strong>
                  <span>{{ pattern.impact }}</span>
                </div>

                <div class="detail-section" v-if="pattern.intervention">
                  <strong>Intervention:</strong>
                  <span>{{ pattern.intervention }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="key-insights">
          <div class="insight-header">
            <Icon name="lightbulb" :size="18" />
            <span>Key Insights</span>
          </div>
          <div class="insights-grid">
            <div class="insight">
              <strong>Trust Networks Shape Power</strong>
              <p>Formal hierarchies matter less than informal trust connections. The person everyone trusts becomes the real leader.</p>
            </div>
            <div class="insight">
              <strong>Broken Trust Spreads</strong>
              <p>One bad actor can poison multiple trust relationships. Social proof works both ways—distrust also propagates.</p>
            </div>
            <div class="insight">
              <strong>Trust Has Momentum</strong>
              <p>Both building and losing trust tend to accelerate. Small consistent actions compound into major reputation changes.</p>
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

interface Pattern {
  id: string
  name: string
  icon: string
  category: string
  health: 'healthy' | 'warning' | 'toxic'
  description: string
  formation: string
  impact: string
  intervention?: string
}

interface Category {
  id: string
  name: string
  icon: string
}

const activeCategory = ref('network')

const categories: Category[] = [
  { id: 'network', name: 'Networks', icon: 'network' },
  { id: 'flow', name: 'Flow', icon: 'trending-up' },
  { id: 'breakdown', name: 'Breakdown', icon: 'alert-triangle' }
]

const patterns: Pattern[] = [
  // Network patterns
  {
    id: 'hub-spoke',
    name: 'Hub and Spoke',
    icon: 'star',
    category: 'network',
    health: 'warning',
    description: 'One central person that everyone trusts, but members don\'t trust each other much.',
    formation: 'Often forms around charismatic founders or when one person does most of the work.',
    impact: 'Efficient decision-making but fragile. If the hub person leaves, the community fragments.',
    intervention: 'Actively build trust connections between members. Rotate responsibilities.'
  },
  {
    id: 'mesh-network',
    name: 'Mesh Network',
    icon: 'network',
    category: 'network',
    health: 'healthy',
    description: 'Dense web of mutual trust relationships. Most people trust most other people.',
    formation: 'Develops over time through shared experiences and consistent positive interactions.',
    impact: 'Resilient and democratic. Decisions emerge from multiple trusted voices, not just one.',
  },
  {
    id: 'clique-clusters',
    name: 'Clique Clusters',
    icon: 'users',
    category: 'network',
    health: 'warning',
    description: 'Separate trusted groups that don\'t communicate well with each other.',
    formation: 'Natural result of shared interests or joining at the same time.',
    impact: 'Can create factional conflicts and make space-wide decisions difficult.',
    intervention: 'Create cross-clique projects. Mix up teams for events and committees.'
  },

  // Flow patterns
  {
    id: 'trust-waterfall',
    name: 'Trust Waterfall',
    icon: 'trending-up',
    category: 'flow',
    health: 'healthy',
    description: 'Trust flows naturally from established members to newcomers through mentorship.',
    formation: 'Happens when trusted members actively take responsibility for newcomer integration.',
    impact: 'Smooth onboarding and cultural preservation. New members quickly become productive.',
  },
  {
    id: 'trust-hoarding',
    name: 'Trust Hoarding',
    icon: 'shield',
    category: 'flow',
    health: 'warning',
    description: 'Established members keep responsibilities to themselves instead of sharing.',
    formation: 'Fear of losing status, perfectionism, or believing others "wouldn\'t do it right."',
    impact: 'Stagnant community growth and eventual burnout of key people.',
    intervention: 'Explicit succession planning. Force documentation. Recognize delegation as leadership.'
  },
  {
    id: 'trust-inflation',
    name: 'Trust Inflation',
    icon: 'trending-up',
    category: 'flow',
    health: 'warning',
    description: 'Rapid promotion of newcomers before they\'ve proven themselves.',
    formation: 'Usually from desperation due to lack of volunteers or poor boundaries.',
    impact: 'Mistakes by unprepared people damage trust in the whole system.',
    intervention: 'Create clear trust levels and requirements. Don\'t skip steps.'
  },

  // Breakdown patterns
  {
    id: 'trust-spiral',
    name: 'Trust Death Spiral',
    icon: 'rotate-ccw',
    category: 'breakdown',
    health: 'toxic',
    description: 'Cascading loss of trust where each betrayal makes everyone more suspicious.',
    formation: 'Often triggered by one major betrayal that makes people question everyone.',
    impact: 'Community becomes paralyzed. Simple decisions become battles. People leave.',
    intervention: 'Address root causes quickly. Consider fresh start or leadership change.'
  },
  {
    id: 'missing-stair',
    name: 'Missing Stair Pattern',
    icon: 'alert-triangle',
    category: 'breakdown',
    health: 'toxic',
    description: 'Everyone knows someone is problematic but nobody addresses it directly.',
    formation: 'Conflict avoidance and hope that the problem will solve itself.',
    impact: 'Problem person drives away newcomers while established members work around them.',
    intervention: 'Direct confrontation or formal removal process. Don\'t let it fester.'
  },
  {
    id: 'trust-bankruptcy',
    name: 'Trust Bankruptcy',
    icon: 'x-circle',
    category: 'breakdown',
    health: 'toxic',
    description: 'Institution\'s reputation is so damaged that even good people are viewed with suspicion.',
    formation: 'Series of scandals or betrayals by trusted leaders.',
    impact: 'Very hard to recruit new members or get anything done. May require rebranding.',
    intervention: 'Complete leadership change, transparency about past issues, patience for reputation to rebuild.'
  }
]

const filteredPatterns = computed(() => {
  return patterns.filter(pattern => pattern.category === activeCategory.value)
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

.patterns-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.tab {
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

.tab:hover,
.tab.active {
  background: var(--accent);
  color: var(--bg);
}

.patterns-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.pattern-card {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
  transition: all 0.2s;
}

.pattern-card.healthy {
  border-left: 4px solid var(--accent);
}

.pattern-card.warning {
  border-left: 4px solid var(--accent-yellow);
}

.pattern-card.toxic {
  border-left: 4px solid var(--accent-red);
}

.pattern-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.pattern-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.pattern-info h3 {
  margin: 0;
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent);
}

.pattern-health {
  font-size: 0.7rem;
  font-family: 'Space Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 2px;
}

.pattern-health.healthy {
  color: var(--accent);
}

.pattern-health.warning {
  color: var(--accent-yellow);
}

.pattern-health.toxic {
  color: var(--accent-red);
}

.pattern-description {
  margin-bottom: 12px;
  font-size: 0.88rem;
  line-height: 1.6;
}

.pattern-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.detail-section {
  font-size: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-section strong {
  color: var(--accent);
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.detail-section span {
  color: var(--text-dim);
  line-height: 1.5;
}

.key-insights {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
  border-left: 4px solid var(--accent);
}

.insight-header {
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

.insights-grid {
  display: grid;
  gap: 12px;
}

.insight {
  padding: 12px;
  background: var(--bg-elevated);
  border-radius: 6px;
}

.insight strong {
  display: block;
  color: var(--accent);
  margin-bottom: 4px;
  font-size: 0.85rem;
}

.insight p {
  margin: 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  line-height: 1.5;
}

@media (max-width: 600px) {
  .patterns-tabs {
    flex-direction: column;
  }

  .tab {
    justify-content: center;
  }
}
</style>
