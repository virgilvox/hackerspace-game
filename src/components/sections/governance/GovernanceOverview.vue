<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 6</span>
        </div>
        <h2 class="chapter-title">Governance Models</h2>
      </div>

      <div class="content">
        <p>
          How you make decisions determines what kind of community you become.
          Each <span class="highlight">governance model</span> creates different
          incentives and outcomes.
        </p>

        <div class="models-grid">
          <div
            v-for="model in models"
            :key="model.id"
            class="model-card"
            @click="selectedModel = model"
            :class="{ selected: selectedModel?.id === model.id }"
          >
            <div class="model-icon">
              <Icon :name="model.icon" :size="24" />
            </div>
            <h3>{{ model.name }}</h3>
            <p>{{ model.tagline }}</p>
          </div>
        </div>

        <div class="model-detail" v-if="selectedModel">
          <div class="detail-header">
            <Icon :name="selectedModel.icon" :size="20" />
            <span>{{ selectedModel.name }}</span>
          </div>
          <p>{{ selectedModel.description }}</p>
          <div class="model-pros-cons">
            <div class="pros">
              <strong>Pros:</strong>
              <ul>
                <li v-for="pro in selectedModel.pros" :key="pro">{{ pro }}</li>
              </ul>
            </div>
            <div class="cons">
              <strong>Cons:</strong>
              <ul>
                <li v-for="con in selectedModel.cons" :key="con">{{ con }}</li>
              </ul>
            </div>
          </div>
          <div class="best-for">
            <strong>Best for:</strong> {{ selectedModel.bestFor }}
          </div>
        </div>

        <div class="model-detail placeholder" v-else>
          <div class="detail-header">
            <Icon name="vote" :size="20" />
            <span>Select a governance model</span>
          </div>
          <p>
            Click any model above to learn about its strengths, weaknesses,
            and what kind of hackerspace it tends to create.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface GovernanceModel {
  id: string
  name: string
  tagline: string
  icon: string
  description: string
  pros: string[]
  cons: string[]
  bestFor: string
}

const selectedModel = ref<GovernanceModel | null>(null)

const models: GovernanceModel[] = [
  {
    id: 'doocracy',
    name: 'Do-ocracy',
    tagline: 'Who does decides',
    icon: 'wrench',
    description: 'Decision-making power follows action. People who do the work get to make the decisions about how that work is done.',
    pros: [
      'Highly efficient for operational decisions',
      'Rewards contribution over talk',
      'Natural meritocracy based on effort',
      'Minimal bureaucracy'
    ],
    cons: [
      'Can exclude people with less time/skills',
      'Risk of mission drift without oversight',
      'May not handle conflicts well',
      'Newcomers can feel shut out'
    ],
    bestFor: 'Maker-focused spaces with clear operational tasks and motivated members'
  },
  {
    id: 'consensus',
    name: 'Consensus',
    tagline: 'Everyone agrees',
    icon: 'users',
    description: 'All major decisions require general agreement from the community. Discussion continues until concerns are addressed.',
    pros: [
      'Very inclusive and democratic',
      'Ensures buy-in from community',
      'Thorough consideration of options',
      'Strong sense of shared ownership'
    ],
    cons: [
      'Can be extremely slow',
      'Vulnerable to single blockers',
      'May avoid difficult decisions',
      'Requires high engagement'
    ],
    bestFor: 'Small, committed communities with shared values and patient members'
  },
  {
    id: 'elected-board',
    name: 'Elected Board',
    tagline: 'Chosen representatives',
    icon: 'vote',
    description: 'Community elects a board of directors who make strategic decisions and hire/fire leadership.',
    pros: [
      'Clear accountability structure',
      'Efficient decision-making',
      'Legal structure for nonprofits',
      'Balances representation with speed'
    ],
    cons: [
      'Can become disconnected from members',
      'Election politics can be divisive',
      'Board may lack operational knowledge',
      'Risk of rubber-stamp governance'
    ],
    bestFor: 'Larger organizations needing legal structure and professional management'
  },
  {
    id: 'benevolent-dictator',
    name: 'Benevolent Dictator',
    tagline: 'Trusted leader decides',
    icon: 'star',
    description: 'One person (often a founder) makes final decisions, ideally with community input but not bound by it.',
    pros: [
      'Very fast decision-making',
      'Clear vision and consistency',
      'Good for crisis management',
      'Can break deadlocks quickly'
    ],
    cons: [
      'Single point of failure',
      'May not scale with growth',
      'Risk of founder syndrome',
      'Community feels powerless'
    ],
    bestFor: 'Early-stage spaces or during major transitions requiring quick decisions'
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

.models-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin: 16px 0;
}

.model-card {
  background: var(--bg-elevated);
  padding: 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
  text-align: center;
}

.model-card:hover,
.model-card.selected {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.model-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
}

.model-card h3 {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent);
  margin: 0 0 6px 0;
}

.model-card p {
  font-size: 0.8rem;
  color: var(--text-dim);
  margin: 0;
  font-style: italic;
}

.model-detail {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 16px;
  margin: 16px 0;
  font-size: 0.88rem;
  border-left: 3px solid var(--accent);
}

.detail-header {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 8px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.model-pros-cons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 16px 0;
}

.pros strong,
.cons strong {
  color: var(--accent);
  font-size: 0.8rem;
  display: block;
  margin-bottom: 8px;
}

.pros ul,
.cons ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.pros li,
.cons li {
  padding: 3px 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  position: relative;
  padding-left: 16px;
  line-height: 1.4;
}

.pros li::before {
  content: '+';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: bold;
}

.cons li::before {
  content: '−';
  position: absolute;
  left: 0;
  color: var(--accent-red);
  font-weight: bold;
}

.best-for {
  margin-top: 16px;
  padding: 12px;
  background: var(--bg);
  border-radius: 4px;
  font-size: 0.85rem;
}

.best-for strong {
  color: var(--accent);
  font-size: 0.8rem;
}

@media (max-width: 600px) {
  .models-grid {
    grid-template-columns: 1fr;
  }

  .model-pros-cons {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
