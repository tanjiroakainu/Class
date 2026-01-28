import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, UserRole } from '@/types'

type UserWithoutPassword = Omit<User, 'password'>

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserWithoutPassword | null>(null)

  const isAuthenticated = computed(() => user.value !== null)
  const userRole = computed<UserRole | null>(() => user.value?.role || null)

  function login(userData: UserWithoutPassword) {
    user.value = userData
    localStorage.setItem('user', JSON.stringify(userData))
  }

  function logout() {
    user.value = null
    localStorage.removeItem('user')
  }

  function initializeAuth() {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      user.value = JSON.parse(storedUser)
    }
  }

  return {
    user,
    isAuthenticated,
    userRole,
    login,
    logout,
    initializeAuth
  }
})
