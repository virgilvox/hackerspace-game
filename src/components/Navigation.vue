<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-dark-900/95 backdrop-blur-sm border-b border-gray-800">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <RouterLink to="/" class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-br from-orange-500 to-cyan-400 rounded-lg flex items-center justify-center">
            <CubeIcon class="w-6 h-6 text-dark-900" />
          </div>
          <span class="font-mono text-lg font-bold gradient-text">Hackerspace Sim</span>
        </RouterLink>

        <div class="hidden md:flex items-center space-x-6">
          <NavLink to="/simulation" :icon="BeakerIcon">Simulation</NavLink>
          <NavLink to="/members" :icon="UsersIcon">Members</NavLink>
          <NavLink to="/governance" :icon="ScaleIcon">Governance</NavLink>
          <NavLink to="/projects" :icon="WrenchScrewdriverIcon">Projects</NavLink>
          <NavLink to="/resources" :icon="CpuChipIcon">Resources</NavLink>
          <NavLink to="/trust" :icon="ShieldCheckIcon">Trust</NavLink>
        </div>

        <button
          @click="toggleMenu"
          class="md:hidden p-2"
        >
          <Bars3Icon v-if="!menuOpen" class="w-6 h-6" />
          <XMarkIcon v-else class="w-6 h-6" />
        </button>
      </div>
    </div>

    <transition name="slide">
      <div v-if="menuOpen" class="md:hidden bg-dark-800 border-t border-gray-800">
        <div class="container mx-auto px-4 py-4 space-y-2">
          <MobileNavLink to="/simulation" :icon="BeakerIcon" @click="menuOpen = false">Simulation</MobileNavLink>
          <MobileNavLink to="/members" :icon="UsersIcon" @click="menuOpen = false">Members</MobileNavLink>
          <MobileNavLink to="/governance" :icon="ScaleIcon" @click="menuOpen = false">Governance</MobileNavLink>
          <MobileNavLink to="/projects" :icon="WrenchScrewdriverIcon" @click="menuOpen = false">Projects</MobileNavLink>
          <MobileNavLink to="/resources" :icon="CpuChipIcon" @click="menuOpen = false">Resources</MobileNavLink>
          <MobileNavLink to="/trust" :icon="ShieldCheckIcon" @click="menuOpen = false">Trust</MobileNavLink>
        </div>
      </div>
    </transition>
  </nav>
  <div class="h-16"></div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BeakerIcon,
  UsersIcon,
  ScaleIcon,
  WrenchScrewdriverIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  CubeIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/vue/24/outline'
import NavLink from './NavLink.vue'
import MobileNavLink from './MobileNavLink.vue'

const menuOpen = ref(false)

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>