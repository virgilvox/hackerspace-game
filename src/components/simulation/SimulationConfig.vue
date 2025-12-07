<template>
  <div class="card">
    <h3 class="text-lg font-mono font-bold mb-4">Configuration</h3>

    <div class="space-y-4">
      <div>
        <label class="block text-sm font-mono text-gray-400 mb-2">Governance Model</label>
        <select
          v-model="config.governance"
          @change="updateConfig"
          class="w-full bg-dark-900 border border-gray-700 rounded px-3 py-2 text-sm"
        >
          <option value="consensus">Consensus</option>
          <option value="board">Board + Do-ocracy</option>
          <option value="doocracy">Pure Do-ocracy</option>
          <option value="bdfl">BDFL</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-mono text-gray-400 mb-2">
          Starting Members: {{ config.memberCount }}
        </label>
        <input
          type="range"
          v-model="config.memberCount"
          @input="updateConfig"
          min="5"
          max="100"
          class="w-full"
        />
      </div>

      <div>
        <label class="block text-sm font-mono text-gray-400 mb-2">
          Builder Ratio: {{ config.builderRatio }}%
        </label>
        <input
          type="range"
          v-model="config.builderRatio"
          @input="updateConfig"
          min="5"
          max="60"
          class="w-full"
        />
      </div>

      <div>
        <label class="block text-sm font-mono text-gray-400 mb-2">
          Code of Conduct Strength: {{ config.cocStrength }}%
        </label>
        <input
          type="range"
          v-model="config.cocStrength"
          @input="updateConfig"
          min="0"
          max="100"
          class="w-full"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  update: [config: typeof config.value]
}>()

const config = ref({
  governance: 'board',
  memberCount: 15,
  builderRatio: 30,
  cocStrength: 50
})

const updateConfig = () => {
  emit('update', { ...config.value })
}
</script>