<template>
  <div class="card">
    <h3 class="text-lg font-mono font-bold mb-4">Statistics</h3>

    <div class="grid grid-cols-2 gap-4">
      <div class="stat-card">
        <div class="text-2xl font-mono text-cyan-400">{{ stats.members }}</div>
        <div class="text-xs text-gray-400 uppercase mt-1">Members</div>
      </div>

      <div class="stat-card">
        <div class="text-2xl font-mono text-cyan-400">{{ stats.trust }}%</div>
        <div class="text-xs text-gray-400 uppercase mt-1">Trust</div>
      </div>

      <div class="stat-card">
        <div class="text-2xl font-mono text-orange-400">{{ stats.productivity }}%</div>
        <div class="text-xs text-gray-400 uppercase mt-1">Productivity</div>
      </div>

      <div class="stat-card">
        <div class="text-2xl font-mono" :class="conflictColor">{{ stats.conflictLevel }}</div>
        <div class="text-xs text-gray-400 uppercase mt-1">Conflict</div>
      </div>

      <div class="stat-card">
        <div class="text-2xl font-mono" :class="healthColor">{{ stats.health }}</div>
        <div class="text-xs text-gray-400 uppercase mt-1">Health</div>
      </div>

      <div class="stat-card">
        <div class="text-2xl font-mono text-yellow-400">${{ stats.funds.toLocaleString() }}</div>
        <div class="text-xs text-gray-400 uppercase mt-1">Funds</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  stats: {
    members: number
    trust: number
    productivity: number
    conflictLevel: string
    health: string
    funds: number
  }
}>()

const conflictColor = computed(() => {
  switch(props.stats.conflictLevel) {
    case 'High': return 'text-red-400'
    case 'Medium': return 'text-yellow-400'
    default: return 'text-green-400'
  }
})

const healthColor = computed(() => {
  switch(props.stats.health) {
    case 'Critical': return 'text-red-400'
    case 'Poor': return 'text-orange-400'
    case 'Fair': return 'text-yellow-400'
    default: return 'text-green-400'
  }
})
</script>