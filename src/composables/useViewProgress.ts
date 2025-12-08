import { ref, computed } from 'vue'

const STORAGE_KEY = 'hackerspace-game-progress'

export interface ViewProgress {
  completedViews: number[]
  currentView: number
  lastVisited: string
  totalTime: number
  achievements: string[]
}

const completedViews = ref<number[]>([])
const currentView = ref(0)
const achievements = ref<string[]>([])
const startTime = Date.now()

export function useViewProgress() {
  const markComplete = (viewIndex: number) => {
    if (!completedViews.value.includes(viewIndex)) {
      completedViews.value.push(viewIndex)
      checkAchievements(viewIndex)
    }
  }

  const isViewComplete = (viewIndex: number) => {
    return completedViews.value.includes(viewIndex)
  }

  const getProgress = () => {
    return {
      completedViews: completedViews.value,
      currentView: currentView.value,
      lastVisited: new Date().toISOString(),
      totalTime: Date.now() - startTime,
      achievements: achievements.value
    } as ViewProgress
  }

  const saveProgress = (current: number, completed: number[]) => {
    currentView.value = current
    completedViews.value = completed

    const progress: ViewProgress = {
      completedViews: completed,
      currentView: current,
      lastVisited: new Date().toISOString(),
      totalTime: Date.now() - startTime,
      achievements: achievements.value
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }

  const loadProgress = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const progress: ViewProgress = JSON.parse(stored)
        completedViews.value = progress.completedViews || []
        currentView.value = progress.currentView || 0
        achievements.value = progress.achievements || []
        return progress
      }
    } catch (e) {
      console.error('Failed to load progress:', e)
    }
    return null
  }

  const resetProgress = () => {
    completedViews.value = []
    currentView.value = 0
    achievements.value = []
    localStorage.removeItem(STORAGE_KEY)
  }

  const checkAchievements = (viewIndex: number) => {
    // Achievement logic
    const achievementMap: Record<number, string> = {
      0: 'first_step', // Complete first view
      6: 'archetype_expert', // Complete archetypes chapter
      12: 'doocracy_master', // Complete do-ocracy chapter
      18: 'trust_builder', // Complete trust chapter
      24: 'conflict_resolver', // Complete conflict chapter
      30: 'governance_guru', // Complete governance chapter
      36: 'lifecycle_expert', // Complete lifecycle chapter
      40: 'sandbox_creator', // Complete sandbox
      44: 'game_complete' // Complete everything
    }

    if (achievementMap[viewIndex] && !achievements.value.includes(achievementMap[viewIndex])) {
      achievements.value.push(achievementMap[viewIndex])
      showAchievementNotification(achievementMap[viewIndex])
    }

    // Check percentage achievements
    const totalViews = 45 // Update based on actual count
    const percentComplete = (completedViews.value.length / totalViews) * 100

    if (percentComplete >= 25 && !achievements.value.includes('quarter_complete')) {
      achievements.value.push('quarter_complete')
      showAchievementNotification('quarter_complete')
    }

    if (percentComplete >= 50 && !achievements.value.includes('half_complete')) {
      achievements.value.push('half_complete')
      showAchievementNotification('half_complete')
    }

    if (percentComplete >= 75 && !achievements.value.includes('three_quarters_complete')) {
      achievements.value.push('three_quarters_complete')
      showAchievementNotification('three_quarters_complete')
    }
  }

  const showAchievementNotification = (achievement: string) => {
    // Emit event or show toast
    console.log('Achievement unlocked:', achievement)
  }

  const completionPercentage = computed(() => {
    const totalViews = 45 // Update based on actual count
    return Math.round((completedViews.value.length / totalViews) * 100)
  })

  return {
    completedViews,
    currentView,
    achievements,
    markComplete,
    isViewComplete,
    getProgress,
    saveProgress,
    loadProgress,
    resetProgress,
    completionPercentage
  }
}