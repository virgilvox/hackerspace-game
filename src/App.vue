<template>
  <div id="app">
    <ViewManager />
  </div>
</template>

<script setup lang="ts">
import ViewManager from '@/components/ViewManager.vue'
</script>

<style>
:root {
  /* Colors */
  --bg: #0d0d0d;
  --bg-elevated: #1a1a1a;
  --bg-card: #151515;
  --text: #e0e0e0;
  --text-dim: #888;
  --border: #333;
  --accent: #00d4aa;
  --accent-orange: #ff6b35;
  --accent-yellow: #ffd166;
  --accent-purple: #8a2be2;
  --accent-red: #ef476f;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Libre Baskerville', serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  overflow-x: hidden;

  /* Grid background pattern */
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Space Mono', monospace;
  line-height: 1.2;
}

/* Selection */
::selection {
  background: var(--accent);
  color: var(--bg);
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg);
}

::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--accent-orange);
}

/* App Container */
#app {
  min-height: 100vh;
  position: relative;
}

/* Utility Classes */
.icon-sm {
  width: 18px;
  height: 18px;
}

.icon {
  width: 24px;
  height: 24px;
}

/* Buttons */
button {
  font-family: inherit;
}

/* Links */
a {
  color: var(--accent);
  text-decoration: none;
  transition: color 0.2s;
}

a:hover {
  color: var(--accent-orange);
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s;
}

.slide-enter-from {
  transform: translateX(20px);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}

/* Focus styles */
*:focus {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

*:focus:not(:focus-visible) {
  outline: none;
}

/* Mobile adjustments */
@media (max-width: 768px) {
  body {
    font-size: 16px;
  }
}

</style>