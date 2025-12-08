<template>
  <section class="view intro-view">
    <div class="view-content">
      <div class="chapter-header">
        <div class="chapter-num">
          <Icon name="hash" :size="16" />
          <span>CHAPTER 2</span>
        </div>
        <h2 class="chapter-title">The Archetypes</h2>
      </div>

      <div class="intro-text">
        <p>Every hackerspace develops its own culture, but certain
          <span class="highlight">member types</span> appear again and again.</p>
      </div>

      <div class="preview-grid">
        <div
          v-for="archetype in archetypes"
          :key="archetype.type"
          class="preview-card"
          @mouseenter="hoveredType = archetype.type"
          @mouseleave="hoveredType = null"
        >
          <Icon :name="archetype.icon" :size="24" />
          <span class="preview-name">{{ archetype.name }}</span>
          <span class="preview-hint" v-if="hoveredType === archetype.type">
            {{ archetype.hint }}
          </span>
        </div>
      </div>

      <div class="teaser">
        <Icon name="info" :size="18" />
        <p>Understanding these personalities helps predict how a community will evolve.</p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Meet them</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const hoveredType = ref<string | null>(null)

const archetypes = [
  { type: 'builder', name: 'Builder', icon: 'wrench', hint: 'Does the work' },
  { type: 'talker', name: 'Talker', icon: 'message-circle', hint: 'Has opinions' },
  { type: 'lurker', name: 'Lurker', icon: 'eye', hint: 'Watches quietly' },
  { type: 'founder', name: 'Founder', icon: 'star', hint: 'Started it all' },
  { type: 'newbie', name: 'Newbie', icon: 'sprout', hint: 'Fresh energy' },
  { type: 'drama', name: 'Drama', icon: 'flame', hint: 'Creates chaos' }
]

const proceed = () => {
  emit('complete')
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

.chapter-header {
  text-align: center;
  margin-bottom: 32px;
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

.chapter-title {
  font-family: 'Space Mono', monospace;
  font-size: clamp(1.8rem, 6vw, 2.5rem);
  color: var(--accent);
  line-height: 1.2;
}

.intro-text {
  text-align: center;
  margin-bottom: 48px;
}

.intro-text p {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--text);
}

.highlight {
  color: var(--accent-orange);
  font-weight: 600;
}

.preview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}

.preview-card {
  aspect-ratio: 1;
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
}

.preview-card:hover {
  border-color: var(--accent-orange);
  transform: translateY(-4px);
  background: rgba(255, 107, 53, 0.1);
}

.preview-name {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  text-transform: uppercase;
  color: var(--text-dim);
}

.preview-hint {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bg-elevated);
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.75rem;
  white-space: nowrap;
  color: var(--accent);
  border: 1px solid var(--accent);
  pointer-events: none;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

.teaser {
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent);
  padding: 16px 20px;
  border-radius: 0 4px 4px 0;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.teaser p {
  margin: 0;
  color: var(--text-dim);
  font-size: 0.95rem;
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

@media (max-width: 480px) {
  .preview-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>