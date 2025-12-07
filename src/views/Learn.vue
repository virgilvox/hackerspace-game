<template>
  <div class="learn-container">
    <!-- Progress Bar - Mobile Optimized -->
    <div class="fixed top-16 left-0 right-0 z-40 bg-dark-900/95 backdrop-blur border-b border-gray-800">
      <div class="px-4 py-2 md:py-3">
        <div class="flex items-center gap-2 md:gap-4">
          <span class="font-mono text-xs md:text-sm text-gray-400 whitespace-nowrap">
            {{ currentChapter + 1 }}/{{ chapters.length }}
          </span>
          <div class="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-orange-500 to-cyan-400 transition-all duration-500"
              :style="{width: ((currentChapter + 1) / chapters.length) * 100 + '%'}"
            ></div>
          </div>
          <button @click="toggleNav" class="p-1 hover:bg-dark-700 rounded md:p-2">
            <Bars3Icon class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Chapter Navigation - Mobile Optimized Overlay -->
    <transition name="slide">
      <div v-if="navOpen"
           class="fixed inset-0 top-16 z-50 md:inset-auto md:right-0 md:top-28 md:w-64 md:h-screen bg-dark-800 md:border-l border-gray-700">
        <div class="h-full overflow-y-auto p-4">
          <h3 class="font-mono text-sm text-cyan-400 mb-4">Chapters</h3>
          <nav class="space-y-2">
            <button
              v-for="(chapter, index) in chapters"
              :key="index"
              @click="goToChapter(index)"
              class="w-full text-left p-3 rounded transition-all text-sm"
              :class="currentChapter === index ? 'bg-dark-700 text-cyan-400' : 'hover:bg-dark-700/50 text-gray-400'"
            >
              <span class="font-mono text-xs">{{ index + 1 }}.</span> {{ chapter.title }}
            </button>
          </nav>
        </div>
      </div>
    </transition>

    <!-- Main Content - Mobile Optimized -->
    <div class="px-4 py-20 md:py-24 mx-auto max-w-4xl">
      <transition name="fade" mode="out-in">
        <component :is="currentChapterComponent" :key="currentChapter" />
      </transition>

      <!-- Navigation Buttons - Mobile Optimized -->
      <div class="flex justify-between items-center mt-8 md:mt-12 pt-6 md:pt-8 border-t border-gray-800">
        <button
          v-if="currentChapter > 0"
          @click="previousChapter"
          class="btn-nav"
        >
          <ChevronLeftIcon class="w-4 h-4 md:w-5 md:h-5" />
          <span class="hidden sm:inline">Previous</span>
        </button>
        <div v-else></div>

        <div class="text-center text-xs text-gray-500 font-mono">
          {{ currentChapter + 1 }} / {{ chapters.length }}
        </div>

        <button
          v-if="currentChapter < chapters.length - 1"
          @click="nextChapter"
          class="btn-nav btn-nav-primary"
        >
          <span class="hidden sm:inline">Next</span>
          <ChevronRightIcon class="w-4 h-4 md:w-5 md:h-5" />
        </button>
        <button
          v-else
          @click="completeLearning"
          class="btn-nav btn-nav-primary text-xs sm:text-sm"
        >
          Complete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  Bars3Icon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/vue/24/outline'

import Chapter0Hero from '@/components/learn/Chapter0Hero.vue'
import Chapter1Intro from '@/components/learn/Chapter1Intro.vue'
import Chapter2Archetypes from '@/components/learn/Chapter2Archetypes.vue'
import Chapter3Doocracy from '@/components/learn/Chapter3Doocracy.vue'
import Chapter4Trust from '@/components/learn/Chapter4Trust.vue'
import Chapter5Conflict from '@/components/learn/Chapter5Conflict.vue'
import Chapter6Governance from '@/components/learn/Chapter6Governance.vue'
import Chapter7Sustainability from '@/components/learn/Chapter7Sustainability.vue'
import Chapter8Sandbox from '@/components/learn/Chapter8Sandbox.vue'
import Chapter9Conclusion from '@/components/learn/Chapter9Conclusion.vue'

const router = useRouter()
const currentChapter = ref(0)
const navOpen = ref(false)

const chapters = [
  { title: 'Begin', component: Chapter0Hero },
  { title: 'What is a Hackerspace?', component: Chapter1Intro },
  { title: 'The Archetypes', component: Chapter2Archetypes },
  { title: 'Do-ocracy', component: Chapter3Doocracy },
  { title: 'Trust Economy', component: Chapter4Trust },
  { title: 'Conflict', component: Chapter5Conflict },
  { title: 'Governance', component: Chapter6Governance },
  { title: 'Sustainability', component: Chapter7Sustainability },
  { title: 'Your Sandbox', component: Chapter8Sandbox },
  { title: 'Key Lessons', component: Chapter9Conclusion }
]

const currentChapterComponent = computed(() => chapters[currentChapter.value].component)

// Close nav when chapter changes on mobile
watch(currentChapter, () => {
  if (window.innerWidth < 768) {
    navOpen.value = false
  }
})

const toggleNav = () => {
  navOpen.value = !navOpen.value
}

const goToChapter = (index: number) => {
  currentChapter.value = index
  navOpen.value = false
  window.scrollTo(0, 0)
}

const nextChapter = () => {
  if (currentChapter.value < chapters.length - 1) {
    currentChapter.value++
    window.scrollTo(0, 0)
  }
}

const previousChapter = () => {
  if (currentChapter.value > 0) {
    currentChapter.value--
    window.scrollTo(0, 0)
  }
}

const completeLearning = () => {
  router.push('/simulation')
}
</script>

<style scoped>
.learn-container {
  min-height: 100vh;
  background: linear-gradient(180deg, var(--bg-dark) 0%, #0f0f0f 100%);
}

.btn-nav {
  @apply flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 text-sm md:text-base;
  @apply bg-dark-700 text-gray-300 rounded-lg transition-all;
  @apply hover:bg-dark-600;
}

.btn-nav-primary {
  @apply bg-orange-500 text-dark-900 hover:bg-cyan-400;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

@media (max-width: 767px) {
  .slide-enter-from,
  .slide-leave-to {
    transform: translateY(100%);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>