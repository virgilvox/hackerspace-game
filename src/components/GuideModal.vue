<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" @click.self="$emit('close')">
    <div class="bg-dark-800 border border-gray-700 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8">
      <div class="flex justify-between items-start mb-6">
        <h2 class="text-2xl font-mono font-bold gradient-text">Simulator Guide</h2>
        <button @click="$emit('close')" class="p-2 hover:bg-dark-700 rounded-lg transition-colors">
          <XMarkIcon class="w-6 h-6" />
        </button>
      </div>

      <div class="space-y-6 text-gray-300">
        <section>
          <h3 class="text-lg font-mono text-cyan-400 mb-2">What is a Hackerspace?</h3>
          <p class="text-sm leading-relaxed">
            A hackerspace is a community-operated workspace where people come together to share tools,
            knowledge, and projects. These spaces are social experiments in self-governance, operating
            on principles radically different from traditional organizations.
          </p>
        </section>

        <section>
          <h3 class="text-lg font-mono text-cyan-400 mb-2">Key Concepts</h3>
          <div class="space-y-3">
            <div>
              <h4 class="font-bold text-orange-400">Do-ocracy</h4>
              <p class="text-sm">Authority comes from doing. The person organizing gets to decide.</p>
            </div>
            <div>
              <h4 class="font-bold text-orange-400">Trust Network</h4>
              <p class="text-sm">Everything runs on trust. It takes months to build, moments to destroy.</p>
            </div>
            <div>
              <h4 class="font-bold text-orange-400">Member Archetypes</h4>
              <p class="text-sm">Different personality types create different dynamics and challenges.</p>
            </div>
          </div>
        </section>

        <section>
          <h3 class="text-lg font-mono text-cyan-400 mb-2">How to Use</h3>
          <ol class="list-decimal list-inside space-y-2 text-sm">
            <li>Start with the Simulation to see the full system in action</li>
            <li>Explore individual modules to understand specific dynamics</li>
            <li>Adjust parameters to see how changes affect outcomes</li>
            <li>Watch for patterns that emerge across different configurations</li>
          </ol>
        </section>

        <section>
          <h3 class="text-lg font-mono text-cyan-400 mb-2">Tips</h3>
          <ul class="list-disc list-inside space-y-2 text-sm">
            <li>Too many talkers without builders leads to endless meetings</li>
            <li>Even one toxic member can shift the entire culture</li>
            <li>Do-ocracy works until irreversible decisions need to be made</li>
            <li>Trust cascades - one betrayal affects the whole network</li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { XMarkIcon } from '@heroicons/vue/24/outline'

defineEmits<{
  close: []
}>()
</script>