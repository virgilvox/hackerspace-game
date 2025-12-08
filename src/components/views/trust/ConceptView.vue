<template>
  <section class="view concept-view">
    <div class="view-content">
      <h3 class="section-title">Trust as Currency</h3>

      <div class="currency-visual">
        <div class="exchange-demo">
          <div class="person person-a">
            <Icon name="user" :size="32" />
            <span>Alice</span>
            <div class="trust-balance">{{ aliceTrust }}</div>
          </div>

          <div class="exchange-arrows">
            <button class="exchange-btn" @click="exchangeTrust('help')">
              <Icon name="heart" :size="20" />
              <span>Help</span>
            </button>
            <div class="arrow-flow" :class="{ active: exchangeType === 'help' }">
              →
            </div>
            <div class="arrow-flow reverse" :class="{ active: exchangeType === 'betray' }">
              ←
            </div>
            <button class="exchange-btn" @click="exchangeTrust('betray')">
              <Icon name="x-circle" :size="20" />
              <span>Betray</span>
            </button>
          </div>

          <div class="person person-b">
            <Icon name="user" :size="32" />
            <span>Bob</span>
            <div class="trust-balance">{{ bobTrust }}</div>
          </div>
        </div>

        <div class="exchange-message" v-if="message">
          {{ message }}
        </div>
      </div>

      <div class="trust-principles">
        <div class="principle" v-for="principle in principles" :key="principle.title">
          <Icon :name="principle.icon" :size="20" />
          <div>
            <h4>{{ principle.title }}</h4>
            <p>{{ principle.desc }}</p>
          </div>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Build networks</span>
        <Icon name="arrow-right" :size="20" />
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

const aliceTrust = ref(50)
const bobTrust = ref(50)
const exchangeType = ref<string | null>(null)
const message = ref('')

const principles = [
  {
    icon: 'trending-up',
    title: 'Earned Slowly',
    desc: 'Each positive interaction adds a little'
  },
  {
    icon: 'trending-down',
    title: 'Lost Quickly',
    desc: 'One betrayal can destroy years of trust'
  },
  {
    icon: 'users',
    title: 'Transfers Between People',
    desc: 'Recommendations carry trust forward'
  },
  {
    icon: 'shield',
    title: 'Enables Risk Taking',
    desc: 'High trust allows bigger collaborations'
  }
]

const exchangeTrust = (type: string) => {
  exchangeType.value = type

  if (type === 'help') {
    aliceTrust.value = Math.min(100, aliceTrust.value + 10)
    bobTrust.value = Math.min(100, bobTrust.value + 10)
    message.value = 'Trust increased! Both parties benefit from cooperation.'
  } else {
    aliceTrust.value = Math.max(0, aliceTrust.value - 30)
    bobTrust.value = Math.max(0, bobTrust.value - 30)
    message.value = 'Trust destroyed! Betrayal hurts both parties.'
  }

  setTimeout(() => {
    exchangeType.value = null
    message.value = ''
  }, 2000)
}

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
  max-width: 700px;
  width: 100%;
}

.section-title {
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  color: var(--accent);
  text-align: center;
  margin-bottom: 40px;
}

.currency-visual {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 32px;
}

.exchange-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.person {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.person span {
  font-family: 'Space Mono', monospace;
  font-size: 0.9rem;
}

.trust-balance {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  color: var(--accent);
  padding: 8px 16px;
  background: var(--bg);
  border-radius: 8px;
  border: 2px solid var(--accent);
  min-width: 60px;
  text-align: center;
}

.exchange-arrows {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.exchange-btn {
  font-family: 'Space Mono', monospace;
  background: var(--bg-elevated);
  color: var(--text);
  border: 1px solid var(--border);
  padding: 8px 16px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 6px;
}

.exchange-btn:hover {
  background: var(--accent-orange);
  color: var(--bg);
  border-color: var(--accent-orange);
}

.arrow-flow {
  font-size: 2rem;
  color: var(--border);
  transition: all 0.3s;
}

.arrow-flow.active {
  color: var(--accent);
  transform: scale(1.2);
}

.arrow-flow.reverse {
  transform: rotate(180deg);
}

.arrow-flow.reverse.active {
  color: var(--accent-red);
  transform: rotate(180deg) scale(1.2);
}

.exchange-message {
  text-align: center;
  font-style: italic;
  color: var(--accent-orange);
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.trust-principles {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.principle {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: var(--bg-elevated);
  border-left: 3px solid var(--accent);
  border-radius: 0 8px 8px 0;
}

.principle h4 {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  margin: 0 0 4px 0;
}

.principle p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-dim);
}

.continue-btn {
  font-family: 'Space Mono', monospace;
  background: var(--accent-orange);
  color: var(--bg);
  border: none;
  padding: 16px 32px;
  font-size: 0.9rem;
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
}

@media (max-width: 600px) {
  .exchange-demo {
    flex-direction: column;
    gap: 24px;
  }

  .exchange-arrows {
    flex-direction: row;
  }

  .arrow-flow {
    transform: rotate(90deg);
  }

  .arrow-flow.reverse {
    transform: rotate(-90deg);
  }

  .arrow-flow.reverse.active {
    transform: rotate(-90deg) scale(1.2);
  }
}
</style>