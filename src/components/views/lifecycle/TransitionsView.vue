<template>
  <section class="view transitions-view">
    <div class="view-content">
      <h3 class="section-title">Critical Transitions</h3>

      <div class="transitions-grid">
        <div
          v-for="(transition, i) in transitions"
          :key="i"
          class="transition-card"
          @click="selectTransition(i)"
          :class="{ selected: selectedTransition === i }"
        >
          <div class="transition-header">
            <Icon :name="transition.icon" :size="24" />
            <h4>{{ transition.name }}</h4>
          </div>

          <div class="transition-arrow">
            <span class="from">{{ transition.from }}</span>
            <Icon name="arrow-right" :size="20" />
            <span class="to">{{ transition.to }}</span>
          </div>

          <transition name="reveal">
            <div class="transition-details" v-if="selectedTransition === i">
              <div class="detail-section">
                <strong>The Challenge:</strong>
                <p>{{ transition.challenge }}</p>
              </div>
              <div class="detail-section">
                <strong>Success looks like:</strong>
                <p class="success">{{ transition.success }}</p>
              </div>
              <div class="detail-section">
                <strong>Failure looks like:</strong>
                <p class="failure">{{ transition.failure }}</p>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <div class="survival-tips">
        <h4>Survival Tips</h4>
        <div class="tip" v-for="tip in survivalTips" :key="tip">
          <Icon name="shield" :size="16" />
          <span>{{ tip }}</span>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Sustainability practices</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const selectedTransition = ref<number | null>(null)

const transitions = [
  {
    name: 'The First Crisis',
    icon: 'alert-triangle',
    from: 'Honeymoon',
    to: 'Reality',
    challenge: 'First major conflict or financial crisis hits. The dream meets harsh reality.',
    success: 'Community rallies, creates processes to handle future crises, bonds strengthen.',
    failure: 'Founders burn out, members leave, space closes within first year.'
  },
  {
    name: 'The Scale Wall',
    icon: 'git-branch',
    from: 'Small & Cozy',
    to: 'Growing Community',
    challenge: 'Informal processes break down. Need real governance and systems.',
    success: 'Implement sustainable governance, delegate responsibilities, maintain culture.',
    failure: 'Chaos, constant conflicts, original members feel alienated and leave.'
  },
  {
    name: 'The Founder Exit',
    icon: 'user-x',
    from: 'Founder-Led',
    to: 'Community-Led',
    challenge: 'Key founder burns out or moves on. Leadership vacuum threatens everything.',
    success: 'Smooth transition, distributed leadership, institutional knowledge preserved.',
    failure: 'Power struggles, loss of vision, slow decline into irrelevance.'
  },
  {
    name: 'The Renewal Point',
    icon: 'refresh-cw',
    from: 'Stagnation',
    to: 'Revival or Death',
    challenge: 'Energy is low, same old faces, equipment aging, enthusiasm gone.',
    success: 'New blood brings fresh energy, reimagined mission, phoenix rises.',
    failure: 'Slow fade into obscurity, eventually close when lease expires.'
  }
]

const survivalTips = [
  'Recognize transitions early - denial makes them worse',
  'Document everything before you lose the people who know',
  'Build redundancy - no single point of failure',
  'Celebrate small wins to maintain morale during hard times',
  'Sometimes the best outcome is a graceful ending'
]

const selectTransition = (index: number) => {
  selectedTransition.value = selectedTransition.value === index ? null : index
}

const proceed = () => {
  emit('next')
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
  max-width: 700px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 32px;
}

.transitions-grid {
  display: grid;
  gap: 20px;
  margin-bottom: 32px;
}

.transition-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.transition-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.transition-card.selected {
  border-color: var(--accent-orange);
  background: var(--bg-elevated);
}

.transition-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.transition-header h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.1rem;
  color: var(--accent-orange);
  margin: 0;
}

.transition-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-elevated);
  border-radius: 8px;
  margin-bottom: 16px;
}

.transition-arrow .from, .transition-arrow .to {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
  padding: 4px 12px;
  background: var(--bg-card);
  border-radius: 4px;
}

.transition-details {
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.detail-section {
  margin-bottom: 16px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-section strong {
  color: var(--accent);
  display: block;
  margin-bottom: 4px;
  font-size: 0.9rem;
}

.detail-section p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
}

.detail-section .success {
  color: var(--accent);
}

.detail-section .failure {
  color: var(--accent-red);
}

.reveal-enter-active, .reveal-leave-active {
  transition: all 0.3s ease;
}

.reveal-enter-from, .reveal-leave-to {
  max-height: 0;
  opacity: 0;
}

.reveal-enter-to, .reveal-leave-from {
  max-height: 300px;
  opacity: 1;
}

.survival-tips {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
}

.survival-tips h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent);
  margin: 0 0 16px 0;
}

.tip {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 12px 0;
}

.tip span {
  line-height: 1.5;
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
}

.continue-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
}
</style>