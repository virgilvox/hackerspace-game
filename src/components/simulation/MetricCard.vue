<template>
  <div class="metric-card">
    <div class="metric-value">{{ value }}</div>
    <div class="metric-label">{{ label }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  value: string | number
  label: string
}>()
</script>

<style scoped>
.metric-card {
  background: var(--bg-card);
  padding: 16px;
  border-radius: 6px;
  text-align: center;
}

.metric-value {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent);
  font-weight: 700;
}

.metric-label {
  font-size: 0.75rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: 4px;
}
</style>