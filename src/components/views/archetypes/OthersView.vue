<template>
  <section class="view others-view">
    <div class="view-content">
      <h3 class="section-title">More Personalities</h3>

      <div class="archetype-grid">
        <div
          v-for="archetype in archetypes"
          :key="archetype.type"
          class="mini-card"
          :class="{ revealed: revealed[archetype.type] }"
          @click="reveal(archetype.type)"
        >
          <div class="mini-front">
            <Icon :name="archetype.icon" :size="32" />
            <h4>{{ archetype.name }}</h4>
          </div>

          <div class="mini-details" v-if="revealed[archetype.type]">
            <p class="mini-desc">{{ archetype.desc }}</p>
            <div class="mini-trait" :class="`trait-${archetype.type}`">
              <Icon name="info" :size="14" />
              <span>{{ archetype.trait }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="summary" v-if="allRevealed">
        <Icon name="users" :size="20" />
        <p>Every community has a unique mix. The key is balance and understanding each type's role.</p>
      </div>

      <button class="continue-btn" v-if="allRevealed" @click="proceed">
        <span>See the mix</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const revealed = ref<Record<string, boolean>>({
  founder: false,
  newbie: false,
  drama: false
})

const archetypes = [
  {
    type: 'founder',
    name: 'THE FOUNDER',
    icon: 'star',
    desc: 'Built this place. Carries institutional memory and strong opinions.',
    trait: 'Legitimate authority but risk of founder\'s syndrome'
  },
  {
    type: 'newbie',
    name: 'THE NEWBIE',
    icon: 'sprout',
    desc: 'Excited and eager. Fresh perspective but doesn\'t know unwritten rules.',
    trait: 'Must earn trust first, vulnerable to problems'
  },
  {
    type: 'drama',
    name: 'THE DRAMA',
    icon: 'flame',
    desc: 'Creates conflict. May be brilliant but toxic. Tests every boundary.',
    trait: 'One bad actor can destroy a community'
  }
]

const allRevealed = computed(() =>
  Object.values(revealed.value).every(v => v)
)

const reveal = (type: string) => {
  if (!revealed.value[type]) {
    revealed.value[type] = true

    if (allRevealed.value) {
      setTimeout(() => {
        emit('complete')
      }, 500)
    }
  }
}

const proceed = () => {
  emit('next')
}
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
  max-width: 600px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 1.8rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 32px;
}

.archetype-grid {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.mini-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 8px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.mini-card:hover {
  transform: translateY(-2px);
  border-color: var(--accent-orange);
}

.mini-card.revealed {
  background: var(--bg-elevated);
}

.mini-front {
  display: flex;
  align-items: center;
  gap: 16px;
}

.mini-front h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  margin: 0;
  flex: 1;
}

.mini-details {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 200px;
  }
}

.mini-desc {
  font-size: 0.9rem;
  color: var(--text);
  line-height: 1.5;
  margin-bottom: 12px;
}

.mini-trait {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 12px;
  background: var(--bg);
  border-radius: 4px;
  font-size: 0.8rem;
  border-left: 3px solid;
}

.trait-founder {
  border-color: var(--accent-yellow);
  color: var(--accent-yellow);
}

.trait-newbie {
  border-color: var(--accent);
  color: var(--accent);
}

.trait-drama {
  border-color: var(--accent-red);
  color: var(--accent-red);
}

.summary {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.summary p {
  margin: 0;
  flex: 1;
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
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
  animation: fadeIn 0.5s ease-out;
}

.continue-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
}
</style>