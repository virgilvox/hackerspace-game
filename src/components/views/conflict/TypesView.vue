<template>
  <section class="view types-view">
    <div class="view-content">
      <h3 class="section-title">Common Conflicts</h3>

      <div class="conflict-types">
        <div
          v-for="conflict in conflicts"
          :key="conflict.type"
          class="conflict-card"
          @click="selectConflict(conflict)"
        >
          <div class="conflict-header">
            <div class="conflict-parties">
              <span class="party">{{ conflict.party1 }}</span>
              <Icon name="zap" :size="20" class="vs-icon" />
              <span class="party">{{ conflict.party2 }}</span>
            </div>
          </div>

          <div class="conflict-issue">
            <Icon :name="conflict.icon" :size="18" />
            <span>{{ conflict.issue }}</span>
          </div>

          <transition name="expand">
            <div class="conflict-details" v-if="selectedConflict === conflict.type">
              <div class="position">
                <strong>{{ conflict.party1 }}:</strong>
                <p>{{ conflict.position1 }}</p>
              </div>
              <div class="position">
                <strong>{{ conflict.party2 }}:</strong>
                <p>{{ conflict.position2 }}</p>
              </div>
              <div class="stakes">
                <Icon name="alert-triangle" :size="16" />
                <p><strong>At stake:</strong> {{ conflict.stakes }}</p>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>See how they escalate</span>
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

interface Conflict {
  type: string
  party1: string
  party2: string
  icon: string
  issue: string
  position1: string
  position2: string
  stakes: string
}

const selectedConflict = ref<string | null>(null)

const conflicts: Conflict[] = [
  {
    type: 'vision',
    party1: 'Old Guard',
    party2: 'New Blood',
    icon: 'compass',
    issue: 'Direction of the space',
    position1: 'We built this place on certain principles. Don\'t fix what isn\'t broken.',
    position2: 'Times have changed. We need to evolve or become irrelevant.',
    stakes: 'Community identity and future growth'
  },
  {
    type: 'resources',
    party1: 'Builder',
    party2: 'Talker',
    icon: 'dollar-sign',
    issue: 'Budget allocation',
    position1: 'We need new equipment to actually make things.',
    position2: 'Community events and outreach bring in new members.',
    stakes: 'Limited funds and space priorities'
  },
  {
    type: 'rules',
    party1: 'Safety First',
    party2: 'Freedom Lovers',
    icon: 'shield',
    issue: 'Rules and liability',
    position1: 'One accident could shut us down. We need strict protocols.',
    position2: 'Too many rules kill creativity. We\'re makers, not bureaucrats.',
    stakes: 'Legal liability vs creative freedom'
  },
  {
    type: 'access',
    party1: 'Key Holders',
    party2: 'Open Access',
    icon: 'key',
    issue: 'Who gets 24/7 access',
    position1: 'Only trusted, contributing members should have keys.',
    position2: 'Restricting access creates an elite class. Everyone should have equal access.',
    stakes: 'Security vs inclusivity'
  }
]

const selectConflict = (conflict: Conflict) => {
  selectedConflict.value = selectedConflict.value === conflict.type ? null : conflict.type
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
  margin-bottom: 32px;
}

.conflict-types {
  display: grid;
  gap: 16px;
  margin-bottom: 32px;
}

.conflict-card {
  background: var(--bg-card);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.conflict-card:hover {
  border-color: var(--accent-red);
  transform: translateY(-2px);
}

.conflict-header {
  margin-bottom: 12px;
}

.conflict-parties {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.party {
  font-family: 'Space Mono', monospace;
  font-size: 1rem;
  color: var(--accent-orange);
  padding: 4px 12px;
  background: var(--bg-elevated);
  border-radius: 4px;
}

.vs-icon {
  color: var(--accent-red);
}

.conflict-issue {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--text-dim);
  font-size: 0.9rem;
}

.conflict-details {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.position {
  margin-bottom: 16px;
}

.position strong {
  color: var(--accent);
  display: block;
  margin-bottom: 4px;
}

.position p {
  margin: 0;
  padding-left: 16px;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-dim);
  font-style: italic;
}

.stakes {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  background: rgba(239, 71, 111, 0.1);
  border-radius: 6px;
  margin-top: 12px;
}

.stakes p {
  margin: 0;
  font-size: 0.9rem;
}

.expand-enter-active, .expand-leave-active {
  transition: all 0.3s ease;
}

.expand-enter-from, .expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to, .expand-leave-from {
  max-height: 400px;
  opacity: 1;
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
  .conflict-parties {
    flex-direction: column;
    gap: 8px;
  }

  .vs-icon {
    transform: rotate(90deg);
  }
}
</style>