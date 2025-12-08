<template>
  <section class="section">
    <div class="section-inner">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="clock" :size="18" />
          <span>LIFECYCLE</span>
        </div>
        <h2 class="chapter-title">Sustainability Phases</h2>
      </div>

      <div class="content">
        <p>
          Hackerspaces follow predictable <span class="highlight">lifecycle patterns</span>.
          Understanding these phases helps you prepare for challenges and
          opportunities ahead.
        </p>

        <div class="phases-timeline">
          <div
            v-for="(phase, index) in phases"
            :key="phase.id"
            class="phase-item"
            @click="selectedPhase = phase"
            :class="{ selected: selectedPhase?.id === phase.id }"
          >
            <div class="phase-number">{{ index + 1 }}</div>
            <div class="phase-content">
              <h3>{{ phase.name }}</h3>
              <div class="phase-duration">{{ phase.duration }}</div>
              <p>{{ phase.summary }}</p>
            </div>
          </div>
        </div>

        <div class="phase-detail" v-if="selectedPhase">
          <div class="detail-header">
            <Icon name="clock" :size="18" />
            <span>{{ selectedPhase.name }}</span>
          </div>
          <p>{{ selectedPhase.description }}</p>

          <div class="phase-characteristics">
            <div class="characteristics-section">
              <strong>Key Characteristics:</strong>
              <ul>
                <li v-for="char in selectedPhase.characteristics" :key="char">{{ char }}</li>
              </ul>
            </div>

            <div class="challenges-section">
              <strong>Main Challenges:</strong>
              <ul>
                <li v-for="challenge in selectedPhase.challenges" :key="challenge">{{ challenge }}</li>
              </ul>
            </div>
          </div>

          <div class="success-factors">
            <strong>Success Factors:</strong>
            <p>{{ selectedPhase.successFactors }}</p>
          </div>
        </div>

        <div class="phase-detail placeholder" v-else>
          <div class="detail-header">
            <Icon name="clock" :size="18" />
            <span>Select a phase</span>
          </div>
          <p>
            Click any phase above to learn about its characteristics, challenges,
            and what it takes to navigate it successfully.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

interface Phase {
  id: string
  name: string
  duration: string
  summary: string
  description: string
  characteristics: string[]
  challenges: string[]
  successFactors: string
}

const selectedPhase = ref<Phase | null>(null)

const phases: Phase[] = [
  {
    id: 'startup',
    name: 'Startup',
    duration: '0-6 months',
    summary: 'High energy, everything is possible, lots of planning.',
    description: 'The honeymoon phase where founders and early members are excited about the vision and working to establish basic operations.',
    characteristics: [
      'Lots of enthusiasm and volunteer energy',
      'Focus on getting doors open',
      'Informal governance and processes',
      'Small, tight-knit founding group'
    ],
    challenges: [
      'Finding suitable space and initial funding',
      'Legal structure and insurance',
      'Basic tool acquisition',
      'Attracting initial members'
    ],
    successFactors: 'Clear founding vision, dedicated core team, sufficient initial funding, and realistic timeline expectations.'
  },
  {
    id: 'growth',
    name: 'Growth',
    duration: '6 months - 2 years',
    summary: 'Rapid expansion, lots of new members, systems under strain.',
    description: 'Membership grows quickly as word spreads. The space becomes busier and more complex, requiring more formal systems.',
    characteristics: [
      'Rapid membership growth',
      'Need for more formal procedures',
      'Equipment and space getting crowded',
      'Diverse new member interests'
    ],
    challenges: [
      'Scaling governance and decision-making',
      'Maintaining culture with new members',
      'Equipment maintenance and replacement',
      'Financial management as complexity grows'
    ],
    successFactors: 'Proactive system development, strong onboarding processes, financial discipline, and maintaining founder involvement.'
  },
  {
    id: 'maturity',
    name: 'Maturity',
    duration: '2-5 years',
    summary: 'Stable operations, established culture, focus on sustainability.',
    description: 'The space has found its rhythm with stable membership, established procedures, and predictable operations.',
    characteristics: [
      'Stable membership and finances',
      'Well-established procedures',
      'Mature tool collection',
      'Clear community culture'
    ],
    challenges: [
      'Avoiding stagnation and complacency',
      'Balancing stability with innovation',
      'Leadership succession planning',
      'Maintaining member engagement'
    ],
    successFactors: 'Continuous improvement mindset, leadership development, strategic planning, and staying connected to member needs.'
  },
  {
    id: 'renewal-decline',
    name: 'Renewal or Decline',
    duration: '5+ years',
    summary: 'Major transition point: evolve and thrive or stagnate and shrink.',
    description: 'Long-established spaces face a critical choice between reinventing themselves or gradually declining as founders move on.',
    characteristics: [
      'Original founders less active',
      'Established but potentially rigid culture',
      'Aging equipment and infrastructure',
      'Generational transitions in membership'
    ],
    challenges: [
      'Founder dependency and succession',
      'Adapting to changing technology/interests',
      'Major infrastructure investments',
      'Competing with newer, shinier spaces'
    ],
    successFactors: 'Successful leadership transition, strategic reinvestment, cultural evolution while maintaining core values, and staying relevant to new generations.'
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

.phases-timeline {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 16px 0;
}

.phase-item {
  background: var(--bg-elevated);
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
  border: 2px solid transparent;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.phase-item:hover,
.phase-item.selected {
  border-color: var(--accent);
  transform: translateX(4px);
}

.phase-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--accent);
  color: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Space Mono', monospace;
  font-weight: 700;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.phase-content h3 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent);
  margin: 0 0 4px 0;
}

.phase-duration {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent-orange);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.phase-content p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.5;
}

.phase-detail {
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

.phase-characteristics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 16px 0;
}

.characteristics-section strong,
.challenges-section strong {
  color: var(--accent);
  font-size: 0.8rem;
  display: block;
  margin-bottom: 8px;
}

.characteristics-section ul,
.challenges-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.characteristics-section li,
.challenges-section li {
  padding: 3px 0;
  font-size: 0.8rem;
  color: var(--text-dim);
  position: relative;
  padding-left: 16px;
  line-height: 1.4;
}

.characteristics-section li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--accent);
}

.challenges-section li::before {
  content: '!';
  position: absolute;
  left: 0;
  color: var(--accent-orange);
  font-weight: bold;
}

.success-factors {
  margin-top: 16px;
  padding: 12px;
  background: var(--bg);
  border-radius: 4px;
  font-size: 0.85rem;
}

.success-factors strong {
  color: var(--accent);
  font-size: 0.8rem;
  display: block;
  margin-bottom: 6px;
}

.success-factors p {
  margin: 0;
  line-height: 1.5;
}

@media (max-width: 600px) {
  .phase-characteristics {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .phase-item {
    flex-direction: column;
    gap: 12px;
  }

  .phase-number {
    align-self: flex-start;
  }
}
</style>
