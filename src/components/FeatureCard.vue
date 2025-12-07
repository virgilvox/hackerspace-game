<template>
  <div class="card hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/10">
    <component :is="icon" class="w-12 h-12 text-cyan-400 mx-auto mb-4" />
    <h3 class="text-lg font-mono font-bold mb-2">{{ title }}</h3>
    <p class="text-sm text-gray-400">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: any
  title: string
  description: string
}>()
</script>