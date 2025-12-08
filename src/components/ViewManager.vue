<template>
  <div class="view-manager">
    <!-- Chapter & Progress Indicator -->
    <div class="view-header">
      <div class="chapter-badge" v-if="currentChapter">
        {{ currentChapter.name }} • VIEW {{ currentViewInChapter }} OF {{ viewsInCurrentChapter }}
      </div>
      <div class="skip-button" v-if="showSkip" @click="skipToNextChapter">
        Skip →
      </div>
    </div>

    <!-- Main View Container -->
    <main class="view-container" ref="viewContainer">
      <transition :name="transitionName" mode="out-in">
        <component
          :is="currentViewComponent"
          :key="currentViewIndex"
          @next="nextView"
          @previous="previousView"
          @complete="markViewComplete"
          @restart="restartExperience"
        />
      </transition>
    </main>

    <!-- Progress Dots -->
    <div class="view-progress">
      <div class="chapter-progress">
        <button
          v-for="(chapter, idx) in chapters"
          :key="idx"
          :class="['chapter-dot', {
            active: currentChapterIndex === idx,
            completed: isChapterComplete(idx)
          }]"
          @click="jumpToChapter(idx)"
          :disabled="!canAccessChapter(idx)"
          :aria-label="chapter.name"
        />
      </div>
      <div class="view-dots" v-if="viewsInCurrentChapter > 1">
        <span
          v-for="i in viewsInCurrentChapter"
          :key="i"
          :class="['view-dot', { active: currentViewInChapter === i }]"
        />
      </div>
    </div>

    <!-- Navigation Controls -->
    <nav class="view-nav">
      <button
        class="nav-btn nav-prev"
        @click="previousView"
        :disabled="currentViewIndex === 0"
        aria-label="Previous view"
      >
        <Icon name="chevron-left" :size="24" />
      </button>

      <div class="nav-center">
        <span class="view-counter">{{ currentViewIndex + 1 }} / {{ totalViews }}</span>
      </div>

      <button
        class="nav-btn nav-next"
        @click="nextView"
        :disabled="currentViewIndex === totalViews - 1"
        aria-label="Next view"
      >
        <Icon name="chevron-right" :size="24" />
      </button>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, shallowRef } from 'vue'
import { useViewProgress } from '@/composables/useViewProgress'
import Icon from '@/components/ui/Icon.vue'

// Import all view components
import * as IntroViews from '@/components/views/intro'
import * as ArchetypeViews from '@/components/views/archetypes'
import * as DoocracyViews from '@/components/views/doocracy'
import * as TrustViews from '@/components/views/trust'
import * as ConflictViews from '@/components/views/conflict'
import * as GovernanceViews from '@/components/views/governance'
import * as LifecycleViews from '@/components/views/lifecycle'
import * as SandboxViews from '@/components/views/sandbox'
import * as ConclusionViews from '@/components/views/conclusion'

// Chapter and view definitions
const chapters = [
  {
    name: 'INTRODUCTION',
    views: [
      { component: IntroViews.HeroView, name: 'Hero' },
      { component: IntroViews.QuestionView, name: 'The Question' },
      { component: IntroViews.WhatIsView, name: 'What is a Hackerspace?' }
    ]
  },
  {
    name: 'ARCHETYPES',
    views: [
      { component: ArchetypeViews.IntroView, name: 'Member Types Intro' },
      { component: ArchetypeViews.BuilderView, name: 'The Builder' },
      { component: ArchetypeViews.TalkerView, name: 'The Talker' },
      { component: ArchetypeViews.LurkerView, name: 'The Lurker' },
      { component: ArchetypeViews.OthersView, name: 'Other Types' },
      { component: ArchetypeViews.MixSimView, name: 'Community Mix' },
      { component: ArchetypeViews.InsightsView, name: 'Mix Insights' }
    ]
  },
  {
    name: 'DO-OCRACY',
    views: [
      { component: DoocracyViews.QuestionView, name: 'Who Decides?' },
      { component: DoocracyViews.ConceptView, name: 'Authority Through Action' },
      { component: DoocracyViews.TaskBoardView, name: 'Task Board' },
      { component: DoocracyViews.VetocracyView, name: 'Failure: Vetocracy' },
      { component: DoocracyViews.MoreFailuresView, name: 'Other Failures' },
      { component: DoocracyViews.BestPracticesView, name: 'Best Practices' }
    ]
  },
  {
    name: 'TRUST',
    views: [
      { component: TrustViews.QuestionView, name: 'How Does Trust Spread?' },
      { component: TrustViews.ConceptView, name: 'Trust as Currency' },
      { component: TrustViews.NetworkBuilderView, name: 'Build Network' },
      { component: TrustViews.BetrayalView, name: 'Betrayal Effects' },
      { component: TrustViews.PatternsView, name: 'Trust Patterns' },
      { component: TrustViews.BuildingTrustView, name: 'Building Trust' }
    ]
  },
  {
    name: 'CONFLICT',
    views: [
      { component: ConflictViews.QuestionView, name: 'Conflict Stages' },
      { component: ConflictViews.TypesView, name: 'Common Conflicts' },
      { component: ConflictViews.EscalationView, name: 'Escalation Ladder' },
      { component: ConflictViews.ResolutionView, name: 'Resolution Strategies' },
      { component: ConflictViews.FailuresView, name: 'When Resolution Fails' },
      { component: ConflictViews.PreventionView, name: 'Prevention Tactics' }
    ]
  },
  {
    name: 'GOVERNANCE',
    views: [
      { component: GovernanceViews.QuestionView, name: 'Who Decides?' },
      { component: GovernanceViews.ModelsView, name: 'Governance Models' },
      { component: GovernanceViews.FailuresView, name: 'When Governance Fails' },
      { component: GovernanceViews.EvolutionView, name: 'Governance Evolution' },
      { component: GovernanceViews.BestPracticesView, name: 'Best Practices' }
    ]
  },
  {
    name: 'LIFECYCLE',
    views: [
      { component: LifecycleViews.QuestionView, name: 'The Lifecycle' },
      { component: LifecycleViews.BurnoutSpiralView, name: 'The Burnout Spiral' },
      { component: LifecycleViews.StagesView, name: 'Lifecycle Stages' },
      { component: LifecycleViews.TransitionsView, name: 'Critical Transitions' },
      { component: LifecycleViews.PreventionView, name: 'Preventing Burnout' },
      { component: LifecycleViews.SustainabilityView, name: 'Building Sustainability' }
    ]
  },
  {
    name: 'SANDBOX',
    views: [
      { component: SandboxViews.IntroView, name: 'Your Sandbox' },
      { component: SandboxViews.BuilderView, name: 'Community Builder' },
      { component: SandboxViews.SimulatorView, name: 'Run Simulation' },
      { component: SandboxViews.LessonsView, name: 'Lessons Learned' }
    ]
  },
  {
    name: 'CONCLUSION',
    views: [
      { component: ConclusionViews.ConclusionView, name: 'The Game Continues' }
    ]
  }
]

// Flatten all views for easy indexing
const allViews = chapters.flatMap((chapter, chapterIdx) =>
  chapter.views.map((view, viewIdx) => ({
    ...view,
    chapterIndex: chapterIdx,
    viewIndexInChapter: viewIdx,
    chapterName: chapter.name
  }))
)

// State
const currentViewIndex = ref(0)
const transitionName = ref('slide-next')
const showSkip = ref(false)
const skipTimer = ref<number | null>(null)

// Use progress composable
const {
  completedViews,
  markComplete,
  isViewComplete,
  saveProgress,
  loadProgress
} = useViewProgress()

// Computed
const currentView = computed(() => allViews[currentViewIndex.value])
const currentViewComponent = shallowRef(currentView.value?.component)
const totalViews = computed(() => allViews.length)
const currentChapter = computed(() => chapters[currentView.value?.chapterIndex])
const currentChapterIndex = computed(() => currentView.value?.chapterIndex || 0)
const currentViewInChapter = computed(() => (currentView.value?.viewIndexInChapter || 0) + 1)
const viewsInCurrentChapter = computed(() => currentChapter.value?.views.length || 0)

// Methods
const nextView = () => {
  console.log('nextView called, currentIndex:', currentViewIndex.value, 'totalViews:', totalViews.value)
  if (currentViewIndex.value < totalViews.value - 1) {
    console.log('Moving to next view')
    transitionName.value = 'slide-next'
    currentViewIndex.value++
    scrollToTop()
    console.log('New index:', currentViewIndex.value)
  } else {
    console.log('Already at last view')
  }
}

const previousView = () => {
  if (currentViewIndex.value > 0) {
    transitionName.value = 'slide-prev'
    currentViewIndex.value--
    scrollToTop()
  }
}

const jumpToChapter = (chapterIdx: number) => {
  if (!canAccessChapter(chapterIdx)) return

  const firstViewIdx = allViews.findIndex(v => v.chapterIndex === chapterIdx)
  if (firstViewIdx !== -1) {
    transitionName.value = firstViewIdx > currentViewIndex.value ? 'slide-next' : 'slide-prev'
    currentViewIndex.value = firstViewIdx
    scrollToTop()
  }
}

const skipToNextChapter = () => {
  const nextChapterIdx = currentChapterIndex.value + 1
  if (nextChapterIdx < chapters.length) {
    jumpToChapter(nextChapterIdx)
  }
}

const canAccessChapter = (chapterIdx: number) => {
  // First chapter always accessible
  if (chapterIdx === 0) return true

  // Check if previous chapter is complete
  const prevChapterViews = allViews.filter(v => v.chapterIndex === chapterIdx - 1)
  return prevChapterViews.every(v => {
    const globalIdx = allViews.indexOf(v)
    return completedViews.value.includes(globalIdx)
  })
}

const isChapterComplete = (chapterIdx: number) => {
  const chapterViews = allViews.filter(v => v.chapterIndex === chapterIdx)
  return chapterViews.every(v => {
    const globalIdx = allViews.indexOf(v)
    return completedViews.value.includes(globalIdx)
  })
}

const markViewComplete = () => {
  markComplete(currentViewIndex.value)
  saveProgress(currentViewIndex.value, completedViews.value)
}

const restartExperience = () => {
  // Reset to first view
  currentViewIndex.value = 0
  // Clear progress
  completedViews.value = []
  // Save cleared progress
  saveProgress(0, [])
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Watch for view changes
watch(currentViewIndex, (newIdx) => {
  // Update component reference
  currentViewComponent.value = allViews[newIdx]?.component

  // Show skip button after 5 seconds on new views
  clearTimeout(skipTimer.value!)
  showSkip.value = false

  if (!isViewComplete(newIdx)) {
    skipTimer.value = window.setTimeout(() => {
      showSkip.value = true
    }, 5000)
  }
})

// Touch/swipe navigation
let touchStartX = 0
let touchEndX = 0

// Detect if we're on a mobile device
const isMobileDevice = () => {
  // Check for both touch capability and screen size
  // This prevents swipe on mobile while allowing it on tablets/desktop with touch
  const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  const isSmallScreen = window.innerWidth <= 768
  return hasTouch && isSmallScreen
}

const handleTouchStart = (e: TouchEvent) => {
  // Disable swipe on mobile devices
  if (isMobileDevice()) return

  touchStartX = e.changedTouches[0].screenX
}

const handleTouchEnd = (e: TouchEvent) => {
  // Disable swipe on mobile devices
  if (isMobileDevice()) return

  touchEndX = e.changedTouches[0].screenX
  handleSwipe()
}

const handleSwipe = () => {
  const swipeThreshold = 50
  const diff = touchStartX - touchEndX

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      nextView() // Swipe left
    } else {
      previousView() // Swipe right
    }
  }
}

// Keyboard navigation
const handleKeydown = (e: KeyboardEvent) => {
  switch(e.key) {
    case 'ArrowLeft':
      previousView()
      break
    case 'ArrowRight':
      nextView()
      break
    case 'Escape':
      if (showSkip.value) skipToNextChapter()
      break
  }
}

// Lifecycle
onMounted(() => {
  loadProgress()

  // Add event listeners
  document.addEventListener('touchstart', handleTouchStart)
  document.addEventListener('touchend', handleTouchEnd)
  document.addEventListener('keydown', handleKeydown)
})

// Cleanup
onUnmounted(() => {
  document.removeEventListener('touchstart', handleTouchStart)
  document.removeEventListener('touchend', handleTouchEnd)
  document.removeEventListener('keydown', handleKeydown)
  clearTimeout(skipTimer.value!)
})
</script>

<style scoped>
.view-manager {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow-x: hidden;
}

/* Header */
.view-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(to bottom, var(--bg) 0%, transparent 100%);
  pointer-events: none;
}

.chapter-badge {
  font-family: 'Space Mono', monospace;
  font-size: 0.7rem;
  color: var(--accent-orange);
  text-transform: uppercase;
  letter-spacing: 2px;
  pointer-events: auto;
}

.skip-button {
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  color: var(--text-dim);
  cursor: pointer;
  padding: 4px 12px;
  border: 1px dashed var(--border);
  background: var(--bg-card);
  transition: all 0.2s;
  pointer-events: auto;
}

.skip-button:hover {
  color: var(--accent);
  border-color: var(--accent);
}

/* Main Container */
.view-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 20px 120px;
}

/* Progress */
.view-progress {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.chapter-progress {
  display: flex;
  gap: 12px;
}

.chapter-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--border);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.chapter-dot:hover:not(:disabled) {
  transform: scale(1.3);
  background: var(--accent-orange);
}

.chapter-dot.active {
  background: var(--accent-orange);
  transform: scale(1.2);
}

.chapter-dot.completed {
  background: var(--accent);
}

.chapter-dot:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.view-dots {
  display: flex;
  gap: 6px;
}

.view-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--border);
  transition: all 0.2s;
}

.view-dot.active {
  background: var(--accent);
  transform: scale(1.3);
}

/* Navigation */
.view-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(to top, var(--bg) 0%, transparent 100%);
  z-index: 100;
}

.nav-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--text);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-btn:hover:not(:disabled) {
  background: var(--accent-orange);
  color: var(--bg);
  border-color: var(--accent-orange);
  transform: scale(1.1);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.nav-center {
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  color: var(--text-dim);
}

/* Transitions */
.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: all 0.3s ease;
}

.slide-next-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-next-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-prev-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}

.slide-prev-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

/* Mobile */
@media (max-width: 768px) {
  .view-header {
    padding: 12px 16px;
  }

  .chapter-badge {
    font-size: 0.65rem;
    padding: 6px 12px;
  }

  .view-container {
    padding: 60px 16px 120px;
  }

  .nav-btn {
    width: 44px;
    height: 44px;
  }

  .chapter-progress {
    gap: 8px;
  }

  .chapter-dot {
    width: 14px;
    height: 14px;
  }

  .view-progress {
    bottom: 70px;
  }

  .view-nav {
    padding: 16px;
  }

  /* Touch targets */
  .nav-btn {
    min-height: 44px;
    min-width: 44px;
  }

  .chapter-dot {
    min-height: 28px;
    min-width: 28px;
    border-radius: 50%;
    padding: 8px;
  }
}
</style>