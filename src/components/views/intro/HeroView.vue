<template>
  <section class="view hero-view">
    <div class="view-content">
      <div class="hero-animation" ref="animationContainer">
        <!-- Mini simulation dots -->
        <div
          v-for="member in members"
          :key="member.id"
          class="member-dot"
          :class="member.type"
          :style="{
            left: member.x + '%',
            top: member.y + '%',
            animationDelay: member.delay + 's'
          }"
        />
      </div>

      <h1 class="hero-title">
        <span class="title-gradient">THE HACKERSPACE GAME</span>
      </h1>

      <button class="hero-button" @click="start">
        <Icon name="play" :size="24" />
        <span>LET ME TRY</span>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const members = ref<Array<{
  id: number
  type: string
  x: number
  y: number
  delay: number
}>>([])

const start = () => {
  emit('complete')
  emit('next')
}

onMounted(() => {
  // Create animated background members
  const types = ['builder', 'talker', 'lurker', 'drama']
  members.value = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    type: types[Math.floor(Math.random() * types.length)],
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3
  }))
})
</script>

<style scoped>
.view {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  overflow: hidden;
}

.view-content {
  max-width: 600px;
  width: 100%;
  text-align: center;
  z-index: 2;
  position: relative;
}

.hero-animation {
  position: absolute;
  inset: -50%;
  z-index: 1;
  opacity: 0.15;
}

.member-dot {
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  animation: float 20s ease-in-out infinite;
}

.member-dot.builder {
  background: var(--accent);
}

.member-dot.talker {
  background: var(--accent-purple);
}

.member-dot.lurker {
  background: #666;
}

.member-dot.drama {
  background: var(--accent-red);
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(30px, -40px) scale(1.1);
  }
  50% {
    transform: translate(-20px, 30px) scale(0.9);
  }
  75% {
    transform: translate(-30px, -20px) scale(1.05);
  }
}

.hero-title {
  font-family: 'Space Mono', monospace;
  font-size: clamp(2.5rem, 10vw, 4.5rem);
  margin-bottom: 48px;
  letter-spacing: -3px;
  animation: slideIn 0.8s ease-out;
}

.title-gradient {
  background: linear-gradient(135deg, var(--accent-orange), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-button {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 20px 48px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 3px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  animation: slideUp 0.8s ease-out 0.4s both;
  position: relative;
  z-index: 10;
}

.hero-button:hover {
  background: var(--accent);
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 20px 40px rgba(0,212,170,0.3);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: clamp(2rem, 12vw, 3rem);
    letter-spacing: -2px;
  }

  .hero-button {
    padding: 16px 32px;
    font-size: 0.9rem;
  }
}
</style>