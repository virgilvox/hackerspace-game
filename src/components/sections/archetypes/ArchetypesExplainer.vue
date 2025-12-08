<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 2</span>
        </div>
        <h2 class="chapter-title">The Archetypes</h2>
      </div>

      <div class="content">
        <p>
          Every hackerspace develops its own culture, but certain
          <span class="highlight">member types</span> appear again and again.
          Understanding these helps predict how a community will evolve.
        </p>

        <div class="archetype-grid">
          <div
            v-for="arch in archetypes"
            :key="arch.id"
            class="archetype"
            @click="selectedArchetype = arch"
            :class="{ selected: selectedArchetype?.id === arch.id }"
          >
            <div class="archetype-icon">
              <Icon :name="arch.icon" :size="24" />
            </div>
            <div class="archetype-name">{{ arch.name }}</div>
          </div>
        </div>

        <div class="explain" v-if="selectedArchetype">
          <div class="explain-title">
            <Icon name="info" :size="18" />
            <span>{{ selectedArchetype.name }}</span>
          </div>
          <p>{{ selectedArchetype.description }}</p>
          <p class="archetype-detail">
            <strong>In Do-ocracy:</strong> {{ selectedArchetype.doocracy }}
          </p>
          <p class="archetype-detail">
            <strong>Risk:</strong> {{ selectedArchetype.risk }}
          </p>
        </div>

        <div class="explain" v-else>
          <div class="explain-title">
            <Icon name="info" :size="18" />
            <span>Select an archetype</span>
          </div>
          Tap any icon above to learn how each type affects hackerspace dynamics,
          their role in do-ocracy, and the risks they bring.
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Archetype {
  id: string
  name: string
  icon: string
  description: string
  doocracy: string
  risk: string
}

const selectedArchetype = ref<Archetype | null>(null)

const archetypes: Archetype[] = [
  {
    id: 'builder',
    name: 'Builder',
    icon: 'wrench',
    description: 'Does work. Ships projects. Fixes things without being asked.',
    doocracy: 'Gains authority naturally by doing work. The backbone of any functioning hackerspace.',
    risk: 'Burns out from carrying too much. May become resentful if work isn\'t acknowledged.'
  },
  {
    id: 'talker',
    name: 'Talker',
    icon: 'message-circle',
    description: 'Has opinions on everything. Attends every meeting. Rarely finishes projects.',
    doocracy: 'In pure do-ocracy, has little power. In consensus systems, can block indefinitely.',
    risk: 'Creates "bikeshedding"—endless debate on trivial matters while big issues languish.'
  },
  {
    id: 'lurker',
    name: 'Lurker',
    icon: 'eye',
    description: 'Pays dues. Shows up occasionally. Votes but doesn\'t volunteer.',
    doocracy: 'Neither helps nor hurts productivity. Provides financial stability through dues.',
    risk: 'Too many lurkers dilutes culture and accountability. Creates "gym membership" syndrome.'
  },
  {
    id: 'founder',
    name: 'Founder',
    icon: 'star',
    description: 'Built this place. Remembers "how things used to be." Institutional memory.',
    doocracy: 'Had legitimate authority through action. May struggle when others take over "their" areas.',
    risk: 'Can become blockers if stuck in the past. "Founder\'s syndrome" kills growing organizations.'
  },
  {
    id: 'newbie',
    name: 'Newbie',
    icon: 'sprout',
    description: 'Excited and eager. Brings fresh energy. Doesn\'t know the unwritten rules.',
    doocracy: 'Has to earn trust before gaining authority. May feel excluded from cliques.',
    risk: 'Vulnerable to missing stairs. May leave if not welcomed. Needs deliberate onboarding.'
  },
  {
    id: 'drama',
    name: 'Drama',
    icon: 'flame',
    description: 'Creates conflict. May be brilliant but toxic. Tests every boundary.',
    doocracy: 'May do impressive work but damages trust and drives away others.',
    risk: 'One bad actor can destroy a community. Others leave rather than deal with them.'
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

.archetype-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 14px 0;
}

.archetype {
  background: var(--bg-elevated);
  padding: 14px 8px;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.archetype:hover,
.archetype.selected {
  border-color: var(--accent);
  transform: translateY(-3px);
}

.archetype-icon {
  width: 44px;
  height: 44px;
  margin: 0 auto 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
}

.archetype-name {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.explain {
  background: var(--bg-elevated);
  border-radius: 6px;
  padding: 14px;
  margin: 10px 0;
  font-size: 0.88rem;
  border-left: 3px solid var(--accent);
}

.explain-title {
  font-family: 'Space Mono', monospace;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 6px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.archetype-detail {
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--text-dim);
}

@media (max-width: 600px) {
  .archetype-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>