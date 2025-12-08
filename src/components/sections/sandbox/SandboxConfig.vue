<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 8</span>
        </div>
        <h2 class="chapter-title">Your Space Sandbox</h2>
      </div>

      <div class="content">
        <p>
          Time to put it all together. Design your ideal hackerspace using
          everything you've learned about <span class="highlight">community dynamics</span>,
          governance, and sustainability.
        </p>

        <div class="config-sections">
          <div class="config-section">
            <div class="section-header">
              <Icon name="users" :size="18" />
              <h3>Community Focus</h3>
            </div>
            <div class="config-options">
              <label
                v-for="focus in communityFoci"
                :key="focus.id"
                class="config-option"
                :class="{ selected: selectedFocus === focus.id }"
              >
                <input
                  type="radio"
                  :value="focus.id"
                  v-model="selectedFocus"
                />
                <div class="option-content">
                  <div class="option-icon">
                    <Icon :name="focus.icon" :size="20" />
                  </div>
                  <div class="option-text">
                    <strong>{{ focus.name }}</strong>
                    <span>{{ focus.description }}</span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <div class="config-section">
            <div class="section-header">
              <Icon name="vote" :size="18" />
              <h3>Governance Model</h3>
            </div>
            <div class="config-options">
              <label
                v-for="gov in governanceModels"
                :key="gov.id"
                class="config-option"
                :class="{ selected: selectedGovernance === gov.id }"
              >
                <input
                  type="radio"
                  :value="gov.id"
                  v-model="selectedGovernance"
                />
                <div class="option-content">
                  <div class="option-icon">
                    <Icon :name="gov.icon" :size="20" />
                  </div>
                  <div class="option-text">
                    <strong>{{ gov.name }}</strong>
                    <span>{{ gov.tagline }}</span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <div class="config-section">
            <div class="section-header">
              <Icon name="sliders-horizontal" :size="18" />
              <h3>Size & Scale</h3>
            </div>
            <div class="size-slider">
              <div class="slider-labels">
                <span>Intimate (10-30 members)</span>
                <span>Large (100+ members)</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                v-model="selectedSize"
                class="size-range"
              />
              <div class="size-indicators">
                <div
                  v-for="n in 5"
                  :key="n"
                  class="size-dot"
                  :class="{ active: selectedSize >= n }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div class="config-result" v-if="hasSelections">
          <div class="result-header">
            <Icon name="lightbulb" :size="20" />
            <h3>Your Space Profile</h3>
          </div>
          <div class="result-content">
            <div class="result-summary">
              <p>
                You're building a <strong>{{ getSizeLabel() }}</strong> space
                focused on <strong>{{ getFocusLabel() }}</strong> with
                <strong>{{ getGovernanceLabel() }}</strong> governance.
              </p>
            </div>
            <div class="recommendations">
              <h4>Key Recommendations:</h4>
              <ul>
                <li v-for="rec in getRecommendations()" :key="rec">{{ rec }}</li>
              </ul>
            </div>
            <div class="challenges">
              <h4>Watch Out For:</h4>
              <ul>
                <li v-for="challenge in getChallenges()" :key="challenge">{{ challenge }}</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="next-steps" v-if="hasSelections">
          <div class="steps-header">
            <Icon name="arrow-right" :size="18" />
            <span>Next Steps</span>
          </div>
          <p>
            Ready to explore how your choices play out? Head to the simulation
            to see your community in action and experiment with different scenarios.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface CommunityFocus {
  id: string
  name: string
  icon: string
  description: string
}

interface GovernanceModel {
  id: string
  name: string
  icon: string
  tagline: string
}

const selectedFocus = ref('')
const selectedGovernance = ref('')
const selectedSize = ref(3)

const communityFoci: CommunityFocus[] = [
  {
    id: 'making',
    name: 'Making & Building',
    icon: 'wrench',
    description: 'Focus on creation, fabrication, and hands-on projects'
  },
  {
    id: 'learning',
    name: 'Learning & Education',
    icon: 'book-open',
    description: 'Emphasis on workshops, classes, and skill development'
  },
  {
    id: 'social',
    name: 'Social & Community',
    icon: 'heart',
    description: 'Building connections and collaborative culture'
  },
  {
    id: 'innovation',
    name: 'Innovation & Entrepreneurship',
    icon: 'lightbulb',
    description: 'Supporting startups, product development, and business'
  }
]

const governanceModels: GovernanceModel[] = [
  { id: 'doocracy', name: 'Do-ocracy', icon: 'wrench', tagline: 'Who does decides' },
  { id: 'consensus', name: 'Consensus', icon: 'users', tagline: 'Everyone agrees' },
  { id: 'board', name: 'Elected Board', icon: 'vote', tagline: 'Representatives decide' },
  { id: 'dictator', name: 'Benevolent Leader', icon: 'star', tagline: 'Trusted leader decides' }
]

const hasSelections = computed(() => {
  return selectedFocus.value && selectedGovernance.value
})

const getSizeLabel = () => {
  const labels = ['tiny', 'intimate', 'medium', 'large', 'massive']
  return labels[selectedSize.value - 1]
}

const getFocusLabel = () => {
  const focus = communityFoci.find(f => f.id === selectedFocus.value)
  return focus?.name.toLowerCase() || ''
}

const getGovernanceLabel = () => {
  const gov = governanceModels.find(g => g.id === selectedGovernance.value)
  return gov?.name.toLowerCase() || ''
}

const getRecommendations = () => {
  const recommendations = []

  // Focus-based recommendations
  if (selectedFocus.value === 'making') {
    recommendations.push('Invest heavily in quality tools and safety training')
    recommendations.push('Create maker-friendly governance (do-ocracy works well)')
  } else if (selectedFocus.value === 'learning') {
    recommendations.push('Develop strong curriculum and instructor pipeline')
    recommendations.push('Focus on welcoming newcomers and inclusive culture')
  } else if (selectedFocus.value === 'social') {
    recommendations.push('Create comfortable social spaces alongside work areas')
    recommendations.push('Plan regular community events and celebrations')
  }

  // Size-based recommendations
  if (selectedSize.value <= 2) {
    recommendations.push('Keep governance simple and informal initially')
    recommendations.push('Focus on building core culture before scaling')
  } else if (selectedSize.value >= 4) {
    recommendations.push('Invest in formal systems and documentation')
    recommendations.push('Plan for professional management and staff')
  }

  return recommendations.slice(0, 3)
}

const getChallenges = () => {
  const challenges = []

  // Governance-based challenges
  if (selectedGovernance.value === 'consensus') {
    challenges.push('Decision-making may be slow with larger groups')
  } else if (selectedGovernance.value === 'doocracy') {
    challenges.push('May exclude people without time or technical skills')
  } else if (selectedGovernance.value === 'dictator') {
    challenges.push('Succession planning is critical for long-term survival')
  }

  // Size-based challenges
  if (selectedSize.value >= 4) {
    challenges.push('Maintaining personal connections becomes harder at scale')
  }

  challenges.push('Financial sustainability requires ongoing attention')

  return challenges.slice(0, 3)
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

.config-sections {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 16px 0;
}

.config-section {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.section-header h3 {
  margin: 0;
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  color: var(--accent);
}

.config-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.config-option {
  cursor: pointer;
  padding: 12px;
  border-radius: 6px;
  border: 2px solid transparent;
  background: var(--bg);
  transition: all 0.2s;
  display: block;
}

.config-option:hover,
.config-option.selected {
  border-color: var(--accent);
}

.config-option input {
  display: none;
}

.option-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.option-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-elevated);
  display: flex;
  align-items: center;
  justify-content: center;
}

.option-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.option-text strong {
  color: var(--accent);
  font-size: 0.85rem;
}

.option-text span {
  color: var(--text-dim);
  font-size: 0.8rem;
  line-height: 1.3;
}

.size-slider {
  padding: 8px;
}

.slider-labels {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.slider-labels span {
  font-size: 0.8rem;
  color: var(--text-dim);
}

.size-range {
  width: 100%;
  height: 4px;
  background: var(--bg);
  outline: none;
  border-radius: 2px;
  margin-bottom: 8px;
  -webkit-appearance: none;
}

.size-range::-webkit-slider-thumb {
  appearance: none;
  width: 16px;
  height: 16px;
  background: var(--accent);
  border-radius: 50%;
  cursor: pointer;
}

.size-range::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: var(--accent);
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.size-indicators {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8px;
}

.size-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--border);
  transition: all 0.2s;
}

.size-dot.active {
  background: var(--accent);
  transform: scale(1.2);
}

.config-result {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
  border-left: 4px solid var(--accent);
}

.result-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.result-header h3 {
  margin: 0;
  font-family: 'Space Mono', monospace;
  color: var(--accent);
  font-size: 1rem;
}

.result-summary p {
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 16px;
}

.recommendations,
.challenges {
  margin-bottom: 16px;
}

.recommendations h4,
.challenges h4 {
  margin: 0 0 8px 0;
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.recommendations ul,
.challenges ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.recommendations li,
.challenges li {
  padding: 4px 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  position: relative;
  padding-left: 16px;
  line-height: 1.4;
}

.recommendations li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--accent);
  font-weight: bold;
}

.challenges li::before {
  content: '⚠';
  position: absolute;
  left: 0;
  color: var(--accent-orange);
}

.next-steps {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 16px;
  margin-top: 16px;
  border-left: 3px solid var(--accent-orange);
}

.steps-header {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent-orange);
  margin-bottom: 8px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.next-steps p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.5;
}

@media (max-width: 600px) {
  .option-content {
    gap: 8px;
  }

  .option-icon {
    width: 32px;
    height: 32px;
  }
}
</style>
