<template>
  <section class="view whatis-view">
    <div class="view-content">
      <h2 class="section-title">What is a Hackerspace?</h2>

      <div class="visual-container">
        <div class="space-visual" @click="toggleElement">
          <div class="element" :class="{ active: activeElement === 'tools' }" data-element="tools">
            <Icon name="wrench" :size="32" />
            <span>Tools</span>
          </div>
          <div class="element" :class="{ active: activeElement === 'people' }" data-element="people">
            <Icon name="users" :size="32" />
            <span>People</span>
          </div>
          <div class="element" :class="{ active: activeElement === 'knowledge' }" data-element="knowledge">
            <Icon name="book-open" :size="32" />
            <span>Knowledge</span>
          </div>
          <div class="element" :class="{ active: activeElement === 'projects' }" data-element="projects">
            <Icon name="rocket" :size="32" />
            <span>Projects</span>
          </div>
        </div>

        <div class="description-box">
          <transition name="fade" mode="out-in">
            <p :key="activeElement">{{ descriptions[activeElement] }}</p>
          </transition>
        </div>
      </div>

      <div class="key-point">
        <Icon name="lightbulb" :size="20" />
        <p>
          Hackerspaces aren't just about tools. They're
          <strong>social experiments in self-governance</strong>.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Show me how</span>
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

const activeElement = ref('tools')

const descriptions = {
  tools: 'Community-owned equipment: 3D printers, laser cutters, soldering stations, power tools. Shared resources that individuals couldn\'t afford alone.',
  people: 'Diverse makers, builders, and thinkers. From engineers to artists, students to retirees, all united by curiosity and creation.',
  knowledge: 'Skills freely shared. Members teach workshops, mentor newcomers, and collaborate on problems no one could solve alone.',
  projects: 'From personal creations to community initiatives. Art installations, repair cafes, educational programs, and startups born here.'
}

const toggleElement = (e: MouseEvent) => {
  const target = (e.target as HTMLElement).closest('.element')
  if (target) {
    activeElement.value = target.dataset.element || 'tools'
  }
}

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

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: clamp(1.6rem, 5vw, 2.2rem);
  color: var(--accent);
  margin-bottom: 32px;
  text-align: center;
}

.visual-container {
  margin-bottom: 32px;
}

.space-visual {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.element {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.element:hover {
  border-color: var(--accent-orange);
  transform: translateY(-2px);
}

.element.active {
  background: rgba(255, 107, 53, 0.1);
  border-color: var(--accent-orange);
  color: var(--accent-orange);
}

.element span {
  font-family: 'Space Mono', monospace;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.description-box {
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent);
  padding: 16px 20px;
  border-radius: 0 4px 4px 0;
  min-height: 80px;
}

.description-box p {
  color: var(--text);
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
}

.key-point {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.key-point p {
  margin: 0;
  flex: 1;
}

.key-point strong {
  color: var(--accent);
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

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@media (max-width: 480px) {
  .space-visual {
    grid-template-columns: repeat(2, 1fr);
  }

  .element {
    padding: 16px;
  }

  .element span {
    font-size: 0.75rem;
  }
}
</style>