import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type MemberType = 'builder' | 'talker' | 'lurker' | 'founder' | 'newbie' | 'drama'

export interface Member {
  id: string
  name: string
  type: MemberType
  skills: string[]
  trust: number
  productivity: number
  conflictLevel: number
  projects: string[]
  joinedAt: Date
  avatar?: string
  position?: { x: number; y: number; z: number }
}

export interface MemberArchetype {
  type: MemberType
  name: string
  icon: string
  color: string
  traits: string
  doocracy: string
  risk: string
  advice: string
  baseStats: {
    productivity: number
    conflictLevel: number
    trust: number
  }
}

export const memberArchetypes: Record<MemberType, MemberArchetype> = {
  builder: {
    type: 'builder',
    name: 'The Builder',
    icon: '🔧',
    color: '#00d4aa',
    traits: 'Does work. Ships projects. Fixes things without being asked.',
    doocracy: 'Gains authority naturally by doing work. The backbone of any functioning hackerspace.',
    risk: 'Burns out from carrying too much. May become resentful if work isn\'t acknowledged.',
    advice: 'Recognize and appreciate builders publicly. Create pathways for them to mentor others.',
    baseStats: { productivity: 90, conflictLevel: 10, trust: 75 }
  },
  talker: {
    type: 'talker',
    name: 'The Talker',
    icon: '💬',
    color: '#9d4edd',
    traits: 'Has opinions on everything. Attends every meeting. Rarely finishes projects.',
    doocracy: 'In pure do-ocracy, has little power. In consensus systems, can block indefinitely.',
    risk: 'Creates bikeshedding: endless debate on trivial matters while big issues languish.',
    advice: 'Redirect energy toward facilitation roles. Set time limits on discussion.',
    baseStats: { productivity: 30, conflictLevel: 40, trust: 60 }
  },
  lurker: {
    type: 'lurker',
    name: 'The Lurker',
    icon: '👀',
    color: '#888888',
    traits: 'Pays dues reliably. Shows up occasionally. Uses equipment. Doesn\'t volunteer.',
    doocracy: 'Neither helps nor hurts productivity. Provides financial stability through dues.',
    risk: 'Too many lurkers dilutes culture and accountability. Creates gym membership syndrome.',
    advice: 'Some lurkers are fine. Engage them with low-commitment asks.',
    baseStats: { productivity: 20, conflictLevel: 5, trust: 50 }
  },
  founder: {
    type: 'founder',
    name: 'The Founder',
    icon: '⭐',
    color: '#ffd166',
    traits: 'Built this place. Remembers how things used to be. Institutional memory.',
    doocracy: 'Had legitimate authority through action. May struggle when others take over their areas.',
    risk: 'Can become blockers if stuck in the past. Founder\'s syndrome kills growing organizations.',
    advice: 'Honor their contributions while creating space for evolution.',
    baseStats: { productivity: 70, conflictLevel: 25, trust: 85 }
  },
  newbie: {
    type: 'newbie',
    name: 'The Newbie',
    icon: '🌱',
    color: '#66d9ef',
    traits: 'Excited and eager. Brings fresh energy. Doesn\'t know the unwritten rules.',
    doocracy: 'Has to earn trust before gaining authority. May feel excluded from cliques.',
    risk: 'Vulnerable to missing stairs. May leave if not welcomed.',
    advice: 'Deliberate onboarding matters. Pair with mentors. Explain the culture explicitly.',
    baseStats: { productivity: 50, conflictLevel: 15, trust: 40 }
  },
  drama: {
    type: 'drama',
    name: 'The Drama',
    icon: '🔥',
    color: '#ef476f',
    traits: 'Creates conflict. May be brilliant but toxic. Tests every boundary.',
    doocracy: 'May do impressive work but damages trust and drives away others.',
    risk: 'One bad actor can destroy a community. Others leave rather than deal with them.',
    advice: 'Clear code of conduct with actual enforcement. Address early.',
    baseStats: { productivity: 40, conflictLevel: 80, trust: 20 }
  }
}

export const useMembersStore = defineStore('members', () => {
  const members = ref<Member[]>([])
  const selectedMemberId = ref<string | null>(null)

  const totalMembers = computed(() => members.value.length)

  const membersByType = computed(() => {
    const counts: Record<MemberType, number> = {
      builder: 0,
      talker: 0,
      lurker: 0,
      founder: 0,
      newbie: 0,
      drama: 0
    }

    members.value.forEach(member => {
      counts[member.type]++
    })

    return counts
  })

  const averageProductivity = computed(() => {
    if (members.value.length === 0) return 0
    const sum = members.value.reduce((acc, m) => acc + m.productivity, 0)
    return Math.round(sum / members.value.length)
  })

  const averageTrust = computed(() => {
    if (members.value.length === 0) return 0
    const sum = members.value.reduce((acc, m) => acc + m.trust, 0)
    return Math.round(sum / members.value.length)
  })

  const conflictLevel = computed(() => {
    if (members.value.length === 0) return 'None'
    const avg = members.value.reduce((acc, m) => acc + m.conflictLevel, 0) / members.value.length
    if (avg > 60) return 'High'
    if (avg > 30) return 'Medium'
    return 'Low'
  })

  const addMember = (type: MemberType, name?: string) => {
    const archetype = memberArchetypes[type]
    const member: Member = {
      id: `member-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name || `${archetype.name} ${members.value.length + 1}`,
      type,
      skills: generateSkills(type),
      trust: archetype.baseStats.trust + (Math.random() * 20 - 10),
      productivity: archetype.baseStats.productivity + (Math.random() * 20 - 10),
      conflictLevel: archetype.baseStats.conflictLevel + (Math.random() * 20 - 10),
      projects: [],
      joinedAt: new Date(),
      position: {
        x: (Math.random() - 0.5) * 10,
        y: Math.random() * 2,
        z: (Math.random() - 0.5) * 10
      }
    }
    members.value.push(member)
    return member
  }

  const removeMember = (id: string) => {
    const index = members.value.findIndex(m => m.id === id)
    if (index !== -1) {
      members.value.splice(index, 1)
    }
  }

  const updateMemberStats = (id: string, updates: Partial<Member>) => {
    const member = members.value.find(m => m.id === id)
    if (member) {
      Object.assign(member, updates)
    }
  }

  const generateSkills = (type: MemberType): string[] => {
    const skillPool = {
      builder: ['3D Printing', 'Laser Cutting', 'Electronics', 'Woodworking', 'Welding', 'CAD'],
      talker: ['Meeting Facilitation', 'Documentation', 'Social Media', 'Networking'],
      lurker: ['Basic Tools', 'Observation'],
      founder: ['Everything', 'History', 'Infrastructure', 'Fundraising'],
      newbie: ['Enthusiasm', 'Learning', 'Fresh Perspective'],
      drama: ['Disruption', 'Debate', 'Criticism']
    }

    const skills = skillPool[type] || []
    return skills.slice(0, Math.floor(Math.random() * skills.length) + 1)
  }

  const initializeDefault = () => {
    addMember('founder', 'Alice Founder')
    addMember('builder', 'Bob Builder')
    addMember('builder', 'Carol Creator')
    addMember('talker', 'Dave Debater')
    addMember('talker', 'Eve Explainer')
    addMember('lurker', 'Frank Floater')
    addMember('lurker', 'Grace Guest')
    addMember('lurker', 'Henry Hover')
    addMember('newbie', 'Ivy Initiate')
    addMember('drama', 'Jack Jester')
  }

  return {
    members,
    selectedMemberId,
    totalMembers,
    membersByType,
    averageProductivity,
    averageTrust,
    conflictLevel,
    addMember,
    removeMember,
    updateMemberStats,
    initializeDefault
  }
})