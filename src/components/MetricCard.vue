<template>
  <div class="metric-card">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <component :is="icon" class="w-5 h-5 text-gray-600" />
        <span class="text-sm font-medium text-gray-700">{{ label }}</span>
      </div>
      <span class="text-lg font-bold" :class="valueClass">
        {{ formattedValue }}
      </span>
    </div>
    <div v-if="showBar" class="mt-2">
      <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          class="h-full transition-all duration-500"
          :class="barColorClass"
          :style="{ width: `${Math.min(100, Math.max(0, barValue))}%` }"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { FunctionalComponent } from 'vue'

const props = defineProps<{
  icon: FunctionalComponent
  label: string
  value: number
  format?: 'number' | 'percent' | 'currency'
  showBar?: boolean
  barValue?: number
  color?: 'green' | 'blue' | 'purple' | 'orange' | 'red'
}>()

const formattedValue = computed(() => {
  switch (props.format) {
    case 'percent':
      return `${Math.round(props.value)}%`
    case 'currency':
      return `$${props.value.toLocaleString()}`
    default:
      return props.value.toLocaleString()
  }
})

const valueClass = computed(() => {
  const colors: Record<string, string> = {
    green: 'text-green-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
    red: 'text-red-600'
  }
  return colors[props.color || 'blue'] || 'text-gray-900'
})

const barColorClass = computed(() => {
  const colors: Record<string, string> = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500'
  }
  return colors[props.color || 'blue'] || 'bg-gray-500'
})
</script>

<style scoped>
.metric-card {
  @apply bg-white p-4 rounded-lg shadow-sm border border-gray-200;
}

@media (max-width: 640px) {
  .metric-card {
    @apply p-3;
  }
}
</style>