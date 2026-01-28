<template>
  <nav class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center gap-3">
          <button 
            v-if="user"
            @click="toggleSidebar"
            class="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          <RouterLink to="/" class="text-lg sm:text-xl font-bold text-primary-700 truncate">
            <span class="hidden sm:inline">Class Scheduling System</span>
            <span class="sm:hidden">CSS</span>
          </RouterLink>
        </div>
        <div class="flex items-center gap-2 sm:gap-4">
          <template v-if="user">
            <span class="hidden sm:inline text-gray-700 text-sm">{{ user.name }}</span>
            <span class="px-2 sm:px-3 py-1 bg-primary-200 text-primary-800 rounded-full text-xs sm:text-sm font-medium">
              {{ user.role }}
            </span>
            <button @click="handleLogout" class="btn-secondary text-xs sm:text-sm px-3 sm:px-4">
              <span class="hidden sm:inline">Logout</span>
              <span class="sm:hidden">Out</span>
            </button>
          </template>
          <template v-else>
            <RouterLink to="/login" class="text-primary-700 hover:text-primary-800 font-medium px-2 sm:px-4 py-2 rounded-lg hover:bg-primary-100 transition-colors text-sm">
              Login
            </RouterLink>
            <RouterLink to="/register" class="btn-primary text-xs sm:text-sm px-3 sm:px-4">
              Register
            </RouterLink>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { RouterLink } from 'vue-router'

const router = useRouter()
const authStore = useAuthStore()

const user = computed(() => authStore.user)

const toggleSidebar = () => {
  window.dispatchEvent(new Event('toggle-sidebar'))
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
