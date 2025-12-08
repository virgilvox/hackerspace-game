<template>
  <section class="section archetype-explorer">
    <div class="section-inner">
      <h2>Meet the Cast</h2>

      <div class="archetype-grid">
        <div v-for="archetype in archetypes" :key="archetype.id"
          class="archetype-card"
          :class="{ expanded: expandedCard === archetype.id }"
          @click="toggleCard(archetype.id)">

          <div class="card-header">
            <div class="archetype-icon">
              <Icon :name="archetype.icon" :size="32" />
            </div>
            <h3>{{ archetype.name }}</h3>
            <span class="archetype-emoji">{{ archetype.emoji }}</span>
          </div>

          <div class="card-content">
            <p class="archetype-tagline">{{ archetype.tagline }}</p>

            <div class="traits">
              <span class="trait-label">Traits:</span>
              <span class="trait-text">{{ archetype.traits }}</span>
            </div>

            <div v-if="expandedCard === archetype.id" class="expanded-content">
              <div class="detail-item">
                <strong>In Do-ocracy:</strong>
                <p>{{ archetype.doocracy }}</p>
              </div>

              <div class="detail-item">
                <strong>Superpower:</strong>
                <p>{{ archetype.superpower }}</p>
              </div>

              <div class="detail-item">
                <strong>Kryptonite:</strong>
                <p>{{ archetype.kryptonite }}</p>
              </div>

              <div class="advice">
                <Icon name="lightbulb" :size="16" />
                <p>{{ archetype.advice }}</p>
              </div>
            </div>

            <button class="expand-btn" @click.stop="toggleCard(archetype.id)">
              <Icon :name="expandedCard === archetype.id ? 'chevron-up' : 'chevron-down'" :size="16" />
              {{ expandedCard === archetype.id ? 'Less' : 'More' }}
            </button>
          </div>
        </div>
      </div>

      <div class="insight-box">
        <Icon name="star" :size="20" />
        <p>
          <strong>Remember:</strong> Every archetype brings value. The healthiest spaces
          have a mix of all types, each contributing their unique strengths.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const expandedCard = ref<string | null>(null)

const archetypes = [
  {
    id: 'builder',
    name: 'The Builder',
    emoji: '🔧',
    icon: 'wrench',
    tagline: 'Talks with their hands',
    traits: 'Creates constantly, solves problems, maintains infrastructure',
    doocracy: 'Natural fit - they just DO. Often accumulate informal power through essential knowledge.',
    superpower: 'Makes ideas real. Their projects inspire and enable others.',
    kryptonite: 'Burnout from taking on too much. Can become bottlenecks.',
    advice: 'Rotate responsibilities. Document your knowledge. It\'s okay to say no.'
  },
  {
    id: 'talker',
    name: 'The Talker',
    emoji: '💬',
    icon: 'message-circle',
    tagline: 'The social glue',
    traits: 'Organizes events, facilitates meetings, manages conflicts',
    doocracy: 'Frustrated when talk doesn\'t equal influence. Excel at coordination tasks.',
    superpower: 'Builds community. Connects people and ideas.',
    kryptonite: 'Can create more meetings than work. May overthink simple problems.',
    advice: 'Balance discussion with action. Set time limits. Ship something.'
  },
  {
    id: 'lurker',
    name: 'The Lurker',
    emoji: '👀',
    icon: 'eye',
    tagline: 'Quiet but essential',
    traits: 'Observes, pays dues, occasionally contributes',
    doocracy: 'Often invisible but financially crucial. Validate the space\'s existence.',
    superpower: 'Provides stability and financial sustainability.',
    kryptonite: 'Can feel excluded from decisions. May drift away silently.',
    advice: 'Your presence matters. Speak up when something affects you.'
  },
  {
    id: 'drama',
    name: 'The Drama',
    emoji: '🔥',
    icon: 'flame',
    tagline: 'Catalyst for change',
    traits: 'Questions everything, challenges norms, starts conflicts',
    doocracy: 'Highlights system failures. Forces difficult conversations.',
    superpower: 'Prevents stagnation. Surfaces hidden problems.',
    kryptonite: 'Can destroy trust. Exhausts community energy.',
    advice: 'Channel energy constructively. Pick battles wisely. Build, don\'t just burn.'
  }
]

function toggleCard(id: string) {
  expandedCard.value = expandedCard.value === id ? null : id
}
</script>

<style scoped>
.archetype-explorer {
  background: linear-gradient(180deg, var(--bg) 0%, rgba(157, 78, 221, 0.05) 100%);
}

.section-inner h2 {
  text-align: center;
  color: var(--accent-purple);
  margin-bottom: 2rem;
  font-size: 2rem;
}

.archetype-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.archetype-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;
}

.archetype-card:hover {
  border-color: var(--accent-purple);
  transform: translateY(-2px);
}

.archetype-card.expanded {
  border-color: var(--accent);
}

.card-header {
  padding: 1.5rem;
  background: var(--bg-elevated);
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
}

.archetype-icon {
  width: 48px;
  height: 48px;
  background: var(--bg);
  border: 2px solid var(--accent-purple);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-purple);
}

.card-header h3 {
  flex: 1;
  margin: 0;
  color: var(--text);
}

.archetype-emoji {
  font-size: 2rem;
  position: absolute;
  right: 1.5rem;
  top: 1.5rem;
  opacity: 0.3;
}

.card-content {
  padding: 1.5rem;
}

.archetype-tagline {
  font-style: italic;
  color: var(--accent-cyan);
  margin-bottom: 1rem;
}

.traits {
  margin-bottom: 1rem;
}

.trait-label {
  color: var(--text-dim);
  font-size: 0.85rem;
  display: block;
  margin-bottom: 0.25rem;
}

.trait-text {
  color: var(--text-secondary);
}

.expanded-content {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
  animation: slideIn 0.3s ease-out;
}

.detail-item {
  margin-bottom: 1rem;
}

.detail-item strong {
  color: var(--accent-purple);
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.detail-item p {
  color: var(--text-secondary);
  margin: 0;
  font-size: 0.95rem;
}

.advice {
  background: var(--bg);
  border-left: 3px solid var(--accent);
  padding: 1rem;
  border-radius: 4px;
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  margin-top: 1rem;
}

.advice p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.expand-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.5rem 1rem;
  color: var(--text-dim);
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.2s;
}

.expand-btn:hover {
  border-color: var(--accent-purple);
  color: var(--accent-purple);
}

.insight-box {
  background: var(--bg-card);
  border: 1px solid var(--accent);
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.insight-box p {
  margin: 0;
  color: var(--text-secondary);
}

@keyframes slideIn {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 500px;
  }
}

@media (max-width: 768px) {
  .archetype-grid {
    grid-template-columns: 1fr;
  }
}
</style>