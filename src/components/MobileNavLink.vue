<template>
  <RouterLink
    :to="to"
    class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200"
    :class="isActive ? 'bg-dark-900 text-cyan-400' : 'text-gray-400 hover:text-gray-100 hover:bg-dark-900/50'"
    @click="$emit('click')"
  >
    <component :is="icon" class="w-5 h-5" />
    <span class="font-mono text-sm"><slot /></span>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const props = defineProps<{
  to: string
  icon: any
}>()

defineEmits<{
  click: []
}>()

const route = useRoute()
const isActive = computed(() => route.path === props.to)
</script>