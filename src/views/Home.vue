<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4">
    <div class="max-w-4xl w-full space-y-8 text-center">
      <div class="space-y-4">
        <h1 class="text-6xl md:text-7xl font-mono font-bold gradient-text animate-pulse-slow">
          HACKERSPACE SIMULATOR
        </h1>
        <p class="text-xl text-gray-400 max-w-2xl mx-auto">
          An interactive exploration of do-ocracy, trust, conflict, and governance in maker communities
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <FeatureCard
          :icon="UsersIcon"
          title="Member Dynamics"
          description="Explore how different personality types interact and affect community culture"
        />
        <FeatureCard
          :icon="CogIcon"
          title="Resource Management"
          description="Balance tools, space, and funding while maintaining growth"
        />
        <FeatureCard
          :icon="ChartBarIcon"
          title="Governance Models"
          description="Test different decision-making structures and see their impacts"
        />
      </div>

      <div class="flex flex-col sm:flex-row gap-4 justify-center mt-12">
        <RouterLink to="/learn" class="btn-primary">
          Start Learning Journey
        </RouterLink>
        <RouterLink to="/simulation" class="btn-secondary">
          Jump to Sandbox
        </RouterLink>
      </div>

      <div class="mt-16 text-sm text-gray-500">
        <p>Based on research from real hackerspaces worldwide</p>
        <p class="mt-2">
          Inspired by Noisebridge, Hackerspace Gent, and countless maker communities
        </p>
      </div>
    </div>

    <transition name="fade">
      <GuideModal v-if="guideOpen" @close="guideOpen = false" />
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { UsersIcon, CogIcon, ChartBarIcon } from '@heroicons/vue/24/outline'
import FeatureCard from '@/components/FeatureCard.vue'
import GuideModal from '@/components/GuideModal.vue'

const guideOpen = ref(false)

const showGuide = () => {
  guideOpen.value = true
}
</script>