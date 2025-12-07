<template>
  <div class="hero-chapter">
    <div class="text-center space-y-8 py-20">
      <h1 class="text-5xl md:text-7xl font-mono font-bold gradient-text animate-pulse-slow">
        THE HACKERSPACE GAME
      </h1>

      <p class="text-xl text-gray-400 max-w-2xl mx-auto">
        An interactive guide to do-ocracy, trust, conflict, and governance in maker communities
      </p>

      <div class="py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
          <div class="bg-dark-700 p-6 rounded-lg border border-gray-800">
            <WrenchScrewdriverIcon class="w-8 h-8 text-cyan-400 mb-3" />
            <h3 class="font-mono text-sm text-cyan-400 mb-2">Learn</h3>
            <p class="text-xs text-gray-400">Understand the social dynamics that make or break maker spaces</p>
          </div>
          <div class="bg-dark-700 p-6 rounded-lg border border-gray-800">
            <BoltIcon class="w-8 h-8 text-orange-400 mb-3" />
            <h3 class="font-mono text-sm text-orange-400 mb-2">Simulate</h3>
            <p class="text-xs text-gray-400">Interactive simulations show how different choices play out</p>
          </div>
          <div class="bg-dark-700 p-6 rounded-lg border border-gray-800">
            <LightBulbIcon class="w-8 h-8 text-purple-400 mb-3" />
            <h3 class="font-mono text-sm text-purple-400 mb-2">Apply</h3>
            <p class="text-xs text-gray-400">Use these insights to build resilient communities</p>
          </div>
        </div>

        <div class="text-gray-500 text-sm space-y-2">
          <p>Based on research from Noisebridge, Hackerspace Gent, and communities worldwide</p>
          <p class="text-xs">Inspired by Nicky Case's Evolution of Trust</p>
        </div>
      </div>

      <div class="animate-bounce text-gray-500 text-sm font-mono">
        Click "Next" to begin your journey ↓
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { WrenchScrewdriverIcon, BoltIcon, LightBulbIcon } from '@heroicons/vue/24/outline'
</script>