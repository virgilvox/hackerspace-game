<template>
  <section class="section hero">
    <div class="hero-content">
      <h1 class="hero-title">
        <span class="title-gradient">THE HACKERSPACE GAME</span>
      </h1>
      <p class="hero-subtitle">
        An interactive guide to do-ocracy, trust, conflict & governance in maker communities
      </p>
      <button class="btn-primary" @click="$emit('start')">
        <Icon name="play" :size="20" />
        <span>BEGIN</span>
      </button>
      <div class="scroll-hint">
        <Icon name="chevrons-down" :size="24" />
        <span>scroll to explore</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/ui/Icon.vue'

defineEmits<{
  start: []
}>()
</script>

<style scoped>
.section {
  min-height: 100vh;
  min-height: 100dvh;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  padding: 20px;
  position: relative;
}

.hero {
  justify-content: center;
  align-items: center;
  text-align: center;
  background: radial-gradient(ellipse at center, rgba(0,212,170,0.08) 0%, transparent 50%);
}

.hero-content {
  max-width: 700px;
  width: 100%;
}

.hero-title {
  font-family: 'Space Mono', monospace;
  font-size: clamp(2rem, 8vw, 3.5rem);
  margin-bottom: 16px;
  letter-spacing: -2px;
}

.title-gradient {
  background: linear-gradient(135deg, var(--accent-orange), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  color: var(--text-dim);
  font-size: clamp(0.95rem, 3vw, 1.15rem);
  max-width: 420px;
  margin: 0 auto 32px;
  line-height: 1.6;
}

.btn-primary {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 16px 40px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 0;
}

.btn-primary:hover {
  background: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0,212,170,0.25);
}

.scroll-hint {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  color: var(--text-dim);
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: float 2s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(6px); }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
}
</style>