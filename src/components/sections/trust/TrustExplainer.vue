<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="18" />
          <span>CHAPTER 4</span>
        </div>
        <h2 class="chapter-title">Trust Networks</h2>
      </div>

      <div class="content">
        <p>
          Hackerspace governance runs on <span class="highlight">trust</span>, not rules.
          Understanding how trust builds, spreads, and breaks down is crucial for
          healthy communities.
        </p>

        <div class="trust-levels">
          <h3>Trust Levels in Communities</h3>
          <div class="levels-grid">
            <div
              v-for="level in trustLevels"
              :key="level.id"
              class="trust-level"
              @click="selectedLevel = level"
              :class="{ selected: selectedLevel?.id === level.id }"
            >
              <div class="level-badge" :class="level.id">
                {{ level.value }}
              </div>
              <div class="level-name">{{ level.name }}</div>
            </div>
          </div>

          <div class="level-detail" v-if="selectedLevel">
            <div class="detail-header">
              <Icon name="handshake" :size="18" />
              <span>{{ selectedLevel.name }}</span>
            </div>
            <p>{{ selectedLevel.description }}</p>
            <div class="trust-example">
              <strong>Example:</strong> {{ selectedLevel.example }}
            </div>
            <div class="trust-actions">
              <div class="actions-section">
                <strong>Builds Trust:</strong>
                <ul>
                  <li v-for="action in selectedLevel.builds" :key="action">{{ action }}</li>
                </ul>
              </div>
              <div class="actions-section">
                <strong>Breaks Trust:</strong>
                <ul>
                  <li v-for="action in selectedLevel.breaks" :key="action">{{ action }}</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="level-detail" v-else>
            <div class="detail-header">
              <Icon name="handshake" :size="18" />
              <span>Select a trust level</span>
            </div>
            <p>
              Click any trust level above to understand how relationships develop
              in hackerspace communities and what behaviors build or destroy trust.
            </p>
          </div>
        </div>

        <div class="trust-insight">
          <Icon name="lightbulb" :size="20" />
          <div class="insight-content">
            <h4>Key Insight: Trust is Context-Specific</h4>
            <p>
              Someone might be highly trusted with tools but not with money,
              or great at technical decisions but poor at social ones.
              Trust isn't binary—it's multidimensional.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface TrustLevel {
  id: string
  name: string
  value: string
  description: string
  example: string
  builds: string[]
  breaks: string[]
}

const selectedLevel = ref<TrustLevel | null>(null)

const trustLevels: TrustLevel[] = [
  {
    id: 'stranger',
    name: 'Stranger',
    value: '0',
    description: 'New person with no track record. Default safety protocols apply.',
    example: 'Fresh member on their first day. Can attend events but needs supervision for tools.',
    builds: [
      'Show up consistently',
      'Follow basic rules without being told',
      'Help with simple tasks',
      'Be respectful and honest'
    ],
    breaks: [
      'Break things without reporting',
      'Ignore safety rules',
      'Take things without asking',
      'Create drama or conflict'
    ]
  },
  {
    id: 'familiar',
    name: 'Familiar Face',
    value: '1',
    description: 'Regular attendee who follows norms. Trusted with basic responsibilities.',
    example: 'Jamie comes to weekly meetups and helps clean up. Can use most tools unsupervised.',
    builds: [
      'Complete small projects successfully',
      'Teach newcomers basic skills',
      'Volunteer for routine tasks',
      'Admit mistakes and learn from them'
    ],
    breaks: [
      'Leave messes for others',
      'Gossip or spread rumors',
      'Monopolize resources',
      'Make commitments you don\'t keep'
    ]
  },
  {
    id: 'trusted',
    name: 'Trusted Member',
    value: '2',
    description: 'Proven contributor with good judgment. Can make independent decisions in their area.',
    example: 'Alex maintains the 3D printer area and trains new users. Has keys to the electronics lab.',
    builds: [
      'Handle equipment emergencies well',
      'Make good judgment calls under pressure',
      'Resolve conflicts diplomatically',
      'Share knowledge generously'
    ],
    breaks: [
      'Abuse access privileges',
      'Make major decisions without consultation',
      'Play favorites or be exclusionary',
      'Let ego override community good'
    ]
  },
  {
    id: 'leader',
    name: 'Community Leader',
    value: '3',
    description: 'Highly trusted member who shapes culture and makes strategic decisions.',
    example: 'Sam organizes events, mentors other leaders, and makes space-wide policy decisions.',
    builds: [
      'Consistently put community first',
      'Develop other leaders',
      'Navigate complex social situations',
      'Balance competing interests fairly'
    ],
    breaks: [
      'Use position for personal gain',
      'Make unilateral major changes',
      'Create insider/outsider dynamics',
      'Become disconnected from membership'
    ]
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

.trust-levels h3 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent);
  margin-bottom: 16px;
}

.levels-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.trust-level {
  background: var(--bg-elevated);
  padding: 12px;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.trust-level:hover,
.trust-level.selected {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.level-badge {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 8px;
  font-family: 'Space Mono', monospace;
  font-weight: 700;
  font-size: 0.9rem;
}

.level-badge.stranger {
  background: var(--bg);
  color: var(--text-dim);
}

.level-badge.familiar {
  background: var(--accent-yellow);
  color: var(--bg);
}

.level-badge.trusted {
  background: var(--accent);
  color: var(--bg);
}

.level-badge.leader {
  background: var(--accent-purple);
  color: var(--text);
}

.level-name {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.level-detail {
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

.trust-example {
  margin: 12px 0;
  padding: 12px;
  background: var(--bg);
  border-radius: 4px;
  font-size: 0.85rem;
  font-style: italic;
  border-left: 2px solid var(--accent-orange);
}

.trust-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 16px;
}

.actions-section strong {
  color: var(--accent);
  font-size: 0.8rem;
  display: block;
  margin-bottom: 8px;
}

.actions-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.actions-section li {
  padding: 4px 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  position: relative;
  padding-left: 16px;
}

.actions-section li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--accent);
}

.trust-insight {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
  margin-top: 20px;
  display: flex;
  gap: 16px;
  align-items: flex-start;
  border-left: 4px solid var(--accent);
}

.insight-content h4 {
  margin: 0 0 8px 0;
  color: var(--accent);
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
}

.insight-content p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.6;
}

@media (max-width: 600px) {
  .levels-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .trust-actions {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .trust-insight {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
