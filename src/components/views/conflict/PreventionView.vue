<template>
  <section class="view prevention-view">
    <div class="view-content">
      <h3 class="section-title">Preventing Conflicts</h3>

      <div class="prevention-grid">
        <div
          v-for="(method, i) in preventionMethods"
          :key="i"
          class="prevention-card"
          :style="{ animationDelay: i * 0.1 + 's' }"
        >
          <div class="card-icon">
            <Icon :name="method.icon" :size="32" />
          </div>
          <h4>{{ method.title }}</h4>
          <p>{{ method.desc }}</p>
        </div>
      </div>

      <div class="conflict-formula">
        <h4>The Prevention Formula</h4>
        <div class="formula">
          <div class="formula-component">
            <Icon name="eye" :size="24" />
            <span>Clear Expectations</span>
          </div>
          <span class="operator">+</span>
          <div class="formula-component">
            <Icon name="message-square" :size="24" />
            <span>Open Communication</span>
          </div>
          <span class="operator">+</span>
          <div class="formula-component">
            <Icon name="users" :size="24" />
            <span>Fair Processes</span>
          </div>
          <span class="operator">=</span>
          <div class="formula-result">
            <Icon name="heart" :size="24" />
            <span>Healthy Community</span>
          </div>
        </div>
      </div>

      <div class="key-insight">
        <Icon name="lightbulb" :size="20" />
        <p>
          <strong>Remember:</strong> Conflict isn't bad. It's how we handle it that matters.
          Healthy conflict leads to growth. Unhealthy conflict destroys communities.
        </p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Next Chapter: Governance</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

const preventionMethods = [
  {
    icon: 'book',
    title: 'Clear Documentation',
    desc: 'Written rules, processes, and expectations prevent misunderstandings'
  },
  {
    icon: 'calendar',
    title: 'Regular Check-ins',
    desc: 'Monthly meetings to surface issues before they escalate'
  },
  {
    icon: 'user-check',
    title: 'Onboarding Process',
    desc: 'New members understand culture and expectations from day one'
  },
  {
    icon: 'target',
    title: 'Shared Goals',
    desc: 'When everyone knows the mission, conflicts have context'
  },
  {
    icon: 'award',
    title: 'Recognition Systems',
    desc: 'Celebrating contributions reduces resentment and competition'
  },
  {
    icon: 'shuffle',
    title: 'Role Rotation',
    desc: 'Sharing responsibilities prevents power concentration'
  }
]

const proceed = () => {
  emit('next')
}

onMounted(() => {
  setTimeout(() => {
    emit('complete')
  }, 1500)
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
}

.view-content {
  max-width: 800px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 40px;
}

.prevention-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.prevention-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 16px;
  background: var(--accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg);
}

.prevention-card h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0 0 12px 0;
}

.prevention-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-dim);
}

.conflict-formula {
  background: var(--bg-elevated);
  border: 2px solid var(--accent);
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 32px;
}

.conflict-formula h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1.2rem;
  color: var(--accent);
  text-align: center;
  margin: 0 0 24px 0;
}

.formula {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.formula-component {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: var(--bg-card);
  border-radius: 8px;
}

.formula-component span {
  font-size: 0.85rem;
  text-align: center;
}

.operator {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent-orange);
}

.formula-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: var(--accent);
  color: var(--bg);
  border-radius: 8px;
  font-weight: bold;
}

.key-insight {
  background: rgba(0, 212, 170, 0.1);
  border: 2px solid rgba(0, 212, 170, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 32px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.key-insight p {
  margin: 0;
  line-height: 1.6;
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 20px 40px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 auto;
}

.continue-btn:hover {
  background: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0,212,170,0.3);
}

@media (max-width: 600px) {
  .prevention-grid {
    grid-template-columns: 1fr;
  }

  .formula {
    flex-direction: column;
  }

  .operator {
    transform: rotate(90deg);
  }
}
</style>