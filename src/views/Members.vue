<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-4xl font-mono font-bold gradient-text mb-4">Member Archetypes</h1>
      <p class="text-gray-400">Understanding the personalities that shape hackerspace culture</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <MemberArchetypeCard
        v-for="archetype in archetypes"
        :key="archetype.type"
        :archetype="archetype"
        @select="selectedArchetype = archetype"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="card">
        <h2 class="text-xl font-mono font-bold mb-4">Community Mix</h2>

        <div class="space-y-4 mb-6">
          <div v-for="type in memberTypes" :key="type">
            <label class="flex items-center justify-between text-sm font-mono text-gray-400 mb-2">
              <span>{{ archetypeMap[type].name }}: {{ memberCounts[type] }}</span>
              <span class="text-cyan-400">{{ getPercentage(type) }}%</span>
            </label>
            <input
              type="range"
              :value="memberCounts[type]"
              @input="updateCount(type, $event)"
              min="0"
              max="10"
              class="w-full"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="stat-card">
            <div class="text-2xl font-mono text-cyan-400">{{ totalMembers }}</div>
            <div class="text-xs text-gray-400 uppercase mt-1">Total</div>
          </div>
          <div class="stat-card">
            <div class="text-2xl font-mono" :class="productivityColor">{{ productivity }}%</div>
            <div class="text-xs text-gray-400 uppercase mt-1">Productivity</div>
          </div>
          <div class="stat-card">
            <div class="text-2xl font-mono" :class="conflictColor">{{ conflictLevel }}</div>
            <div class="text-xs text-gray-400 uppercase mt-1">Conflict</div>
          </div>
          <div class="stat-card">
            <div class="text-2xl font-mono" :class="cultureColor">{{ culture }}</div>
            <div class="text-xs text-gray-400 uppercase mt-1">Culture</div>
          </div>
        </div>
      </div>

      <div class="card" v-if="selectedArchetype">
        <h2 class="text-xl font-mono font-bold mb-4">
          {{ selectedArchetype.icon }} {{ selectedArchetype.name }}
        </h2>

        <div class="space-y-4 text-sm">
          <div>
            <h3 class="font-bold text-cyan-400 mb-1">Traits</h3>
            <p class="text-gray-300">{{ selectedArchetype.traits }}</p>
          </div>

          <div>
            <h3 class="font-bold text-cyan-400 mb-1">In Do-ocracy</h3>
            <p class="text-gray-300">{{ selectedArchetype.doocracy }}</p>
          </div>

          <div>
            <h3 class="font-bold text-orange-400 mb-1">Risk</h3>
            <p class="text-gray-300">{{ selectedArchetype.risk }}</p>
          </div>

          <div>
            <h3 class="font-bold text-green-400 mb-1">Advice</h3>
            <p class="text-gray-300">{{ selectedArchetype.advice }}</p>
          </div>

          <div class="pt-4 border-t border-gray-700">
            <h3 class="font-bold text-purple-400 mb-2">Base Statistics</h3>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-400">Productivity</span>
                <span class="text-cyan-400">{{ selectedArchetype.baseStats.productivity }}%</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-400">Conflict Level</span>
                <span class="text-orange-400">{{ selectedArchetype.baseStats.conflictLevel }}%</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-400">Trust</span>
                <span class="text-green-400">{{ selectedArchetype.baseStats.trust }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { memberArchetypes, type MemberArchetype, type MemberType } from '@/stores/members'
import MemberArchetypeCard from '@/components/members/MemberArchetypeCard.vue'

const archetypes = Object.values(memberArchetypes)
const archetypeMap = memberArchetypes
const memberTypes: MemberType[] = ['builder', 'talker', 'lurker', 'founder', 'newbie', 'drama']

const selectedArchetype = ref<MemberArchetype | null>(archetypes[0])

const memberCounts = ref<Record<MemberType, number>>({
  builder: 3,
  talker: 2,
  lurker: 4,
  founder: 1,
  newbie: 2,
  drama: 0
})

const totalMembers = computed(() => {
  return Object.values(memberCounts.value).reduce((sum, count) => sum + count, 0)
})

const getPercentage = (type: MemberType) => {
  if (totalMembers.value === 0) return 0
  return Math.round((memberCounts.value[type] / totalMembers.value) * 100)
}

const productivity = computed(() => {
  if (totalMembers.value === 0) return 0

  let totalProductivity = 0
  for (const type of memberTypes) {
    totalProductivity += memberCounts.value[type] * archetypeMap[type].baseStats.productivity
  }
  return Math.round(totalProductivity / totalMembers.value)
})

const conflictLevel = computed(() => {
  if (totalMembers.value === 0) return 'None'

  let totalConflict = 0
  for (const type of memberTypes) {
    totalConflict += memberCounts.value[type] * archetypeMap[type].baseStats.conflictLevel
  }
  const avg = totalConflict / totalMembers.value

  if (avg > 60) return 'High'
  if (avg > 30) return 'Medium'
  return 'Low'
})

const culture = computed(() => {
  if (totalMembers.value === 0) return 'Empty'

  const builderRatio = memberCounts.value.builder / totalMembers.value
  const talkerRatio = memberCounts.value.talker / totalMembers.value
  const dramaRatio = memberCounts.value.drama / totalMembers.value

  if (dramaRatio > 0.15) return 'Toxic'
  if (talkerRatio > builderRatio && talkerRatio > 0.3) return 'Talky'
  if (builderRatio > 0.4) return 'Builder'
  return 'Healthy'
})

const productivityColor = computed(() => {
  if (productivity.value > 70) return 'text-green-400'
  if (productivity.value > 40) return 'text-yellow-400'
  return 'text-red-400'
})

const conflictColor = computed(() => {
  switch(conflictLevel.value) {
    case 'High': return 'text-red-400'
    case 'Medium': return 'text-yellow-400'
    default: return 'text-green-400'
  }
})

const cultureColor = computed(() => {
  switch(culture.value) {
    case 'Toxic': return 'text-red-400'
    case 'Talky': return 'text-purple-400'
    case 'Builder': return 'text-cyan-400'
    case 'Healthy': return 'text-green-400'
    default: return 'text-gray-400'
  }
})

const updateCount = (type: MemberType, event: Event) => {
  const target = event.target as HTMLInputElement
  memberCounts.value[type] = parseInt(target.value)
}
</script>