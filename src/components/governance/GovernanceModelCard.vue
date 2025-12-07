<template>
  <div
    class="card hover:border-cyan-400/50 transition-all duration-300 cursor-pointer"
    :class="{ 'border-cyan-400 shadow-lg shadow-cyan-400/20': active }"
    @click="$emit('select')"
  >
    <div class="flex items-start gap-4">
      <div class="text-3xl">{{ model.icon }}</div>
      <div class="flex-1">
        <h3 class="text-lg font-mono font-bold mb-2" :style="{color: model.color}">
          {{ model.name }}
        </h3>
        <p class="text-sm text-gray-400">{{ model.description }}</p>

        <div class="mt-4 grid grid-cols-2 gap-2">
          <div class="text-xs">
            <span class="text-gray-500">Speed:</span>
            <span class="text-cyan-400 ml-1">{{ model.metrics.speed }}%</span>
          </div>
          <div class="text-xs">
            <span class="text-gray-500">Inclusive:</span>
            <span class="text-purple-400 ml-1">{{ model.metrics.inclusivity }}%</span>
          </div>
          <div class="text-xs">
            <span class="text-gray-500">Scalable:</span>
            <span class="text-orange-400 ml-1">{{ model.metrics.scalability }}%</span>
          </div>
          <div class="text-xs">
            <span class="text-gray-500">Conflict:</span>
            <span class="text-green-400 ml-1">{{ model.metrics.conflictResolution }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  model: {
    id: string
    name: string
    description: string
    icon: string
    color: string
    metrics: {
      speed: number
      inclusivity: number
      scalability: number
      conflictResolution: number
    }
  }
  active: boolean
}>()

defineEmits<{
  select: []
}>()
</script>