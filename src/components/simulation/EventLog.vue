<template>
  <div class="card">
    <h3 class="text-lg font-mono font-bold mb-4">Event Log</h3>

    <div class="bg-dark-900 rounded p-3 h-64 overflow-y-auto space-y-2">
      <TransitionGroup name="list">
        <div
          v-for="event in events"
          :key="event.id"
          class="log-entry"
          :class="event.type"
        >
          <span class="text-gray-500 mr-2">{{ formatTime(event.timestamp) }}</span>
          {{ event.message }}
        </div>
      </TransitionGroup>
      <div v-if="events.length === 0" class="text-gray-500 text-sm text-center py-8">
        No events yet...
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns'

defineProps<{
  events: Array<{
    id: string
    message: string
    type: 'positive' | 'negative' | 'neutral'
    timestamp: Date
  }>
}>()

const formatTime = (date: Date) => {
  return format(date, 'HH:mm:ss')
}
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>