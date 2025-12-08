<template>
  <section class="view conclusion-view">
    <div class="view-content">
      <div class="conclusion-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CONCLUSION</span>
        </div>
        <h2 class="conclusion-title">The Game Continues</h2>
      </div>

      <div class="journey-recap">
        <h3>What You've Learned</h3>
        <div class="chapter-summary">
          <div
            v-for="(chapter, i) in chapters"
            :key="i"
            class="chapter-card"
            :style="{ animationDelay: i * 0.15 + 's' }"
          >
            <Icon :name="chapter.icon" :size="24" />
            <div class="chapter-content">
              <h4>{{ chapter.name }}</h4>
              <p>{{ chapter.lesson }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="key-insights">
        <h3>The Universal Truths</h3>
        <div class="insight" v-for="insight in keyInsights" :key="insight">
          <Icon name="star" :size="18" />
          <span>{{ insight }}</span>
        </div>
      </div>

      <div class="final-message">
        <Icon name="heart" :size="32" />
        <div class="message-content">
          <h3>Your Turn</h3>
          <p>
            Every hackerspace is someone's attempt to create the community they wish existed.
            Some fail spectacularly. Some fade quietly. A precious few become institutions
            that outlive their founders and inspire others.
          </p>
          <p>
            <strong>The difference isn't luck.</strong> It's understanding the game, respecting the patterns,
            and building with both passion and pragmatism. You now have the knowledge. The question
            is: what will you do with it?
          </p>
        </div>
      </div>

      <div class="call-to-action">
        <h3>Go Build Something Amazing</h3>
        <div class="action-buttons">
          <a href="https://wiki.hackerspaces.org" target="_blank" class="action-btn">
            <Icon name="external-link" :size="20" />
            <span>Find Existing Spaces</span>
          </a>
          <a href="https://hackerspace.design/" target="_blank" class="action-btn primary">
            <Icon name="rocket" :size="20" />
            <span>Start a Hackerspace</span>
          </a>
        </div>
      </div>

      <div class="credits">
        <p class="author">
          Made by <a href="https://github.com/virgilvox" target="_blank" rel="noopener">Moheeb Zara @virgilvox</a><br>
          Member of <a href="https://heatsynclabs.org" target="_blank" rel="noopener">HeatSync Labs</a>
        </p>
        <p>
          Built with love by builders, for builders.<br>
          May your spaces thrive and your communities flourish.
        </p>
      </div>

      <button class="restart-btn" @click="restart">
        <Icon name="refresh-cw" :size="20" />
        <span>Play Again</span>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  restart: []
  complete: []
}>()

const chapters = [
  {
    name: 'Archetypes',
    icon: 'users',
    lesson: 'Every community needs builders, but also organizers and bridge-builders'
  },
  {
    name: 'Do-ocracy',
    icon: 'hammer',
    lesson: 'Authority through action works until it doesn\'t. Plan for failure modes'
  },
  {
    name: 'Trust',
    icon: 'shield',
    lesson: 'Trust is earned slowly and lost quickly. Protect it like your most valuable asset'
  },
  {
    name: 'Conflict',
    icon: 'zap',
    lesson: 'Conflict is inevitable. Having a process matters more than avoiding it'
  },
  {
    name: 'Governance',
    icon: 'crown',
    lesson: 'No model is perfect. Choose one your community will actually follow'
  },
  {
    name: 'Lifecycle',
    icon: 'refresh-cw',
    lesson: 'All communities evolve or die. Embrace change as the price of survival'
  }
]

const keyInsights = [
  'Community building is a learnable skill, not magic',
  'Small decisions early have huge impacts later',
  'Culture beats rules every time',
  'Energy is finite. Manage it like any other resource',
  'Success breeds new problems. Stay vigilant',
  'The best time to plan for crisis is before it hits'
]

const restart = () => {
  emit('restart')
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

.conclusion-header {
  text-align: center;
  margin-bottom: 48px;
}

.chapter-num {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent-orange);
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 8px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.conclusion-title {
  font-family: 'Space Mono', monospace;
  font-size: clamp(2rem, 8vw, 3rem);
  color: var(--accent);
  line-height: 1.2;
}

.journey-recap {
  margin-bottom: 48px;
}

.journey-recap h3 {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 32px;
}

.chapter-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.chapter-card {
  display: flex;
  gap: 16px;
  background: var(--bg-card);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
  padding: 20px;
  opacity: 0;
  animation: slideInUp 0.6s ease-out forwards;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.chapter-content h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0 0 8px 0;
}

.chapter-content p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-dim);
}

.key-insights {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 48px;
}

.key-insights h3 {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent);
  margin: 0 0 24px 0;
  text-align: center;
}

.insight {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 16px 0;
  padding: 8px 0;
}

.insight span {
  line-height: 1.6;
  font-weight: 500;
}

.final-message {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 48px;
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.message-content h3 {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent);
  margin: 0 0 16px 0;
}

.message-content p {
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.call-to-action {
  text-align: center;
  margin-bottom: 48px;
}

.call-to-action h3 {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
  margin-bottom: 24px;
}

.action-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  text-decoration: none;
  padding: 16px 24px;
  border-radius: 8px;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.action-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
}

.credits {
  text-align: center;
  color: var(--text-dim);
  font-style: italic;
  margin-bottom: 32px;
}

.restart-btn {
  font-family: 'Space Mono', monospace;
  background: var(--border);
  color: var(--text);
  border: 2px solid var(--border);
  padding: 16px 32px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 auto;
  border-radius: 8px;
}

.restart-btn:hover {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
  transform: translateY(-2px);
}

.action-btn.primary {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
}

.action-btn.primary:hover {
  background: var(--accent-orange);
  border-color: var(--accent-orange);
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(255, 107, 53, 0.4);
}

.credits .author {
  font-family: 'Space Mono', monospace;
  margin-bottom: 16px;
  font-size: 0.95rem;
}

.credits .author a {
  color: var(--accent-orange);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: all 0.3s;
}

.credits .author a:hover {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

@media (max-width: 600px) {
  .chapter-summary {
    grid-template-columns: 1fr;
  }

  .final-message {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
}
</style>