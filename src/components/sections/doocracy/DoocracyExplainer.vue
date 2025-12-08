<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 3</span>
        </div>
        <h2 class="chapter-title">Do-ocracy</h2>
      </div>

      <div class="content">
        <p>
          <span class="highlight">Do-ocracy</span> is a form of governance where
          those who do the work make the decisions. It's the natural order of
          hackerspace operations.
        </p>

        <div class="principle-cards">
          <div
            v-for="principle in principles"
            :key="principle.id"
            class="principle-card"
            @click="selectedPrinciple = principle"
            :class="{ selected: selectedPrinciple?.id === principle.id }"
          >
            <div class="principle-icon">
              <Icon :name="principle.icon" :size="24" />
            </div>
            <div class="principle-title">{{ principle.title }}</div>
            <div class="principle-subtitle">{{ principle.subtitle }}</div>
          </div>
        </div>

        <div class="explanation" v-if="selectedPrinciple">
          <div class="explanation-header">
            <Icon name="lightbulb" :size="18" />
            <span>{{ selectedPrinciple.title }}</span>
          </div>
          <p>{{ selectedPrinciple.description }}</p>
          <div class="example">
            <strong>Example:</strong> {{ selectedPrinciple.example }}
          </div>
        </div>

        <div class="explanation" v-else>
          <div class="explanation-header">
            <Icon name="lightbulb" :size="18" />
            <span>Select a principle</span>
          </div>
          <p>
            Tap any principle above to understand how do-ocracy works in practice.
            These aren't just rules—they're the organic patterns that emerge in
            healthy maker communities.
          </p>
        </div>

        <div class="doocracy-quote">
          <Icon name="lightbulb" :size="20" />
          <blockquote>
            "He who does the work, makes the rules."
            <br>— Traditional hackerspace wisdom
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Principle {
  id: string
  title: string
  subtitle: string
  icon: string
  description: string
  example: string
}

const selectedPrinciple = ref<Principle | null>(null)

const principles: Principle[] = [
  {
    id: 'action-authority',
    title: 'Action = Authority',
    subtitle: 'Doers earn decision power',
    icon: 'wrench',
    description: 'Authority comes from doing work, not from titles or votes. If you fix the laser cutter, you get to decide how it\'s used. If you organize events, you choose the schedule.',
    example: 'Sarah has been maintaining the 3D printers for months. When someone suggests changing the filament policy, her opinion carries the most weight because she does the work.'
  },
  {
    id: 'objections-must-do',
    title: 'Objections Must Do',
    subtitle: 'Complaints require solutions',
    icon: 'alert-triangle',
    description: 'Anyone can object to how something is done, but objections only count if you\'re willing to do the work to fix it. Criticism without contribution is just noise.',
    example: 'When Mike complained about the messy workshop, he was told "great, you\'re now in charge of organizing it." He either steps up or stops complaining.'
  },
  {
    id: 'temporary-stewardship',
    title: 'Temporary Stewardship',
    subtitle: 'Power follows engagement',
    icon: 'refresh-cw',
    description: 'Authority isn\'t permanent. When someone stops doing the work, they lose decision-making power in that area. This prevents stagnant leadership and "founder\'s syndrome."',
    example: 'Alex founded the electronics lab but stopped using it. When new members wanted to reorganize, Alex\'s historical role didn\'t override the current users\' needs.'
  },
  {
    id: 'bias-toward-action',
    title: 'Bias Toward Action',
    subtitle: 'Done beats perfect',
    icon: 'fast-forward',
    description: 'Do-ocracy favors quick action over endless debate. Better to try something that works 80% of the time than debate the perfect solution forever.',
    example: 'The space needed better lighting. Instead of forming a committee, Jamie bought LED strips and installed them over the weekend. Problem solved.'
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

.principle-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin: 16px 0;
}

.principle-card {
  background: var(--bg-elevated);
  padding: 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
  text-align: center;
}

.principle-card:hover,
.principle-card.selected {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.principle-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 12px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
}

.principle-title {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--accent);
  margin-bottom: 4px;
}

.principle-subtitle {
  font-size: 0.8rem;
  color: var(--text-dim);
}

.explanation {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 16px;
  margin: 16px 0;
  font-size: 0.88rem;
  border-left: 3px solid var(--accent);
}

.explanation-header {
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

.example {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 0.85rem;
  color: var(--text-dim);
  font-style: italic;
}

.doocracy-quote {
  background: var(--bg-card);
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
  text-align: center;
  border-left: 4px solid var(--accent-orange);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

blockquote {
  font-style: italic;
  color: var(--accent-orange);
  font-size: 1.1rem;
  line-height: 1.5;
  margin: 0;
}

@media (max-width: 600px) {
  .principle-cards {
    grid-template-columns: 1fr;
  }
}
</style>
