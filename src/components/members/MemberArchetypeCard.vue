<template>
  <div
    class="card hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/10 cursor-pointer"
    @click="$emit('select', archetype)"
  >
    <div class="text-4xl mb-3 text-center">{{ archetype.icon }}</div>
    <h3 class="text-lg font-mono font-bold mb-2 text-center" :style="{color: archetype.color}">
      {{ archetype.name }}
    </h3>
    <p class="text-sm text-gray-400 text-center">{{ archetype.traits }}</p>

    <div class="mt-4 pt-4 border-t border-gray-700 grid grid-cols-3 gap-2 text-center">
      <div>
        <div class="text-xs text-gray-500">Prod</div>
        <div class="text-sm font-mono text-cyan-400">{{ archetype.baseStats.productivity }}%</div>
      </div>
      <div>
        <div class="text-xs text-gray-500">Conflict</div>
        <div class="text-sm font-mono text-orange-400">{{ archetype.baseStats.conflictLevel }}%</div>
      </div>
      <div>
        <div class="text-xs text-gray-500">Trust</div>
        <div class="text-sm font-mono text-green-400">{{ archetype.baseStats.trust }}%</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MemberArchetype } from '@/stores/members'

defineProps<{
  archetype: MemberArchetype
}>()

defineEmits<{
  select: [archetype: MemberArchetype]
}>()
</script>