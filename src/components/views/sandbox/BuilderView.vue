<template>
  <section class="view builder-view">
    <div class="view-content">
      <h3 class="section-title">Community Builder</h3>

      <div class="builder-container">
        <div class="member-pool">
          <h4>Available Members</h4>
          <div class="member-types">
            <div
              v-for="type in memberTypes"
              :key="type.name"
              class="member-card"
              @click="addMember(type)"
              :class="{ disabled: community.length >= maxMembers }"
            >
              <Icon :name="type.icon" :size="24" />
              <span>{{ type.name }}</span>
              <div class="member-traits">
                <span class="trait">+{{ type.builds }}</span>
                <span class="trait">{{ type.talks }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="community-space">
          <h4>Your Community ({{ community.length }}/{{ maxMembers }})</h4>
          <div class="community-grid">
            <div
              v-for="(member, i) in community"
              :key="i"
              class="community-member"
              @click="removeMember(i)"
            >
              <Icon :name="member.icon" :size="20" />
              <span>{{ member.name }}</span>
              <Icon name="x" :size="14" class="remove-icon" />
            </div>
          </div>

          <div class="community-stats">
            <div class="stat">
              <span class="stat-label">Build Power</span>
              <div class="stat-bar">
                <div class="stat-fill build" :style="{ width: buildPower + '%' }"></div>
              </div>
            </div>
            <div class="stat">
              <span class="stat-label">Talk Power</span>
              <div class="stat-bar">
                <div class="stat-fill talk" :style="{ width: talkPower + '%' }"></div>
              </div>
            </div>
            <div class="stat">
              <span class="stat-label">Balance</span>
              <div class="stat-bar">
                <div class="stat-fill balance" :style="{ width: balance + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="analysis-box" v-if="community.length >= 3">
        <Icon name="info" :size="18" />
        <p>{{ communityAnalysis }}</p>
      </div>

      <button class="continue-btn" @click="proceed">
        <span>Set governance</span>
        <Icon name="arrow-right" :size="20" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Icon from '@/components/ui/Icon.vue'

const emit = defineEmits<{
  next: []
  complete: []
}>()

interface MemberType {
  name: string
  icon: string
  builds: number
  talks: number
}

const maxMembers = 12
const community = ref<MemberType[]>([])

const memberTypes: MemberType[] = [
  { name: 'Builder', icon: 'hammer', builds: 10, talks: 2 },
  { name: 'Talker', icon: 'message-circle', builds: 2, talks: 10 },
  { name: 'Organizer', icon: 'calendar', builds: 5, talks: 8 },
  { name: 'Teacher', icon: 'book-open', builds: 6, talks: 7 },
  { name: 'Lurker', icon: 'eye', builds: 1, talks: 1 },
  { name: 'Hacker', icon: 'terminal', builds: 9, talks: 3 }
]

const addMember = (type: MemberType) => {
  if (community.value.length < maxMembers) {
    community.value.push({ ...type })
  }
}

const removeMember = (index: number) => {
  community.value.splice(index, 1)
}

const buildPower = computed(() => {
  if (community.value.length === 0) return 0
  const total = community.value.reduce((sum, m) => sum + m.builds, 0)
  return Math.min(100, (total / (community.value.length * 10)) * 100)
})

const talkPower = computed(() => {
  if (community.value.length === 0) return 0
  const total = community.value.reduce((sum, m) => sum + m.talks, 0)
  return Math.min(100, (total / (community.value.length * 10)) * 100)
})

const balance = computed(() => {
  const diff = Math.abs(buildPower.value - talkPower.value)
  return Math.max(0, 100 - diff * 2)
})

const communityAnalysis = computed(() => {
  if (buildPower.value > 70 && talkPower.value < 30) {
    return 'Heavy builder focus. Great output but poor at attracting new members or securing funding.'
  }
  if (talkPower.value > 70 && buildPower.value < 30) {
    return 'Meeting-heavy culture. Lots of discussion but little gets built. Frustration likely.'
  }
  if (balance.value > 80) {
    return 'Well-balanced community! Good mix of doing and planning. Sustainable growth likely.'
  }
  if (community.value.filter(m => m.name === 'Lurker').length > community.value.length / 3) {
    return 'Too many passive members. Need more active contributors or space will struggle.'
  }
  return 'Interesting mix. Watch for conflicts between different working styles.'
})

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
  margin-bottom: 32px;
}

.builder-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 32px;
}

.member-pool, .community-space {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 20px;
}

.member-pool h4, .community-space h4 {
  font-family: 'Space Mono', monospace;
  color: var(--accent-orange);
  margin: 0 0 16px 0;
}

.member-types {
  display: grid;
  gap: 12px;
}

.member-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-elevated);
  border: 2px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.member-card:hover:not(.disabled) {
  border-color: var(--accent);
  transform: translateX(4px);
}

.member-card.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.member-card span {
  flex: 1;
}

.member-traits {
  display: flex;
  gap: 8px;
}

.trait {
  font-size: 0.8rem;
  padding: 2px 6px;
  background: var(--bg-card);
  border-radius: 4px;
  color: var(--text-dim);
}

.community-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 8px;
  margin-bottom: 20px;
  min-height: 100px;
}

.community-member {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  transition: all 0.3s;
}

.community-member:hover {
  border-color: var(--accent-red);
}

.community-member span {
  font-size: 0.85rem;
  flex: 1;
}

.remove-icon {
  color: var(--accent-red);
  opacity: 0;
  transition: opacity 0.3s;
}

.community-member:hover .remove-icon {
  opacity: 1;
}

.community-stats {
  display: grid;
  gap: 12px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stat-label {
  font-size: 0.8rem;
  color: var(--text-dim);
  min-width: 80px;
}

.stat-bar {
  flex: 1;
  height: 8px;
  background: var(--bg);
  border-radius: 4px;
  overflow: hidden;
}

.stat-fill {
  height: 100%;
  transition: width 0.5s ease-out;
}

.stat-fill.build {
  background: var(--accent);
}

.stat-fill.talk {
  background: var(--accent-orange);
}

.stat-fill.balance {
  background: linear-gradient(90deg, var(--accent), var(--accent-orange));
}

.analysis-box {
  background: rgba(0, 212, 170, 0.1);
  border: 1px solid rgba(0, 212, 170, 0.3);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.analysis-box p {
  margin: 0;
  line-height: 1.5;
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

@media (max-width: 700px) {
  .builder-container {
    grid-template-columns: 1fr;
  }
}
</style>