<template>
  <div class="min-h-screen bg-gray-50">
    <PublicNavbar />
    <div class="flex items-center justify-center px-4 py-8 sm:py-16">
    <div class="max-w-md w-full">
      <div class="card">
        <h2 class="text-2xl font-bold text-center mb-6">Login</h2>
        
        <!-- Admin Credentials Info -->
        <div class="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
          <p class="text-sm font-semibold text-primary-800 mb-2">🔑 Admin Login Credentials:</p>
          <div class="text-sm text-gray-700 space-y-1">
            <p><span class="font-medium">Email:</span> admin@gmail.com</p>
            <p><span class="font-medium">Password:</span> admin123</p>
          </div>
        </div>
        
        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Username or Email</label>
            <input
              v-model="username"
              type="text"
              class="input-field"
              placeholder="Enter your username or email"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              v-model="password"
              type="password"
              class="input-field"
              placeholder="Enter your password"
              required
            />
          </div>
          <div v-if="errorMessage" class="text-red-600 text-sm text-center">
            {{ errorMessage }}
          </div>
          <button type="submit" class="btn-primary w-full">Login</button>
          <div class="text-center mt-4">
            <p class="text-sm text-gray-600">
              Don't have an account?
              <RouterLink to="/register" class="text-primary-700 hover:underline font-medium">
                Register as Student
              </RouterLink>
            </p>
          </div>
        </form>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { findUserByUsername } from '@/stores/users'
import PublicNavbar from '@/components/PublicNavbar.vue'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const errorMessage = ref('')

const handleLogin = () => {
  errorMessage.value = ''
  
  const user = findUserByUsername(username.value)
  
  if (!user) {
    errorMessage.value = 'Invalid username or password'
    return
  }
  
  if (user.password !== password.value) {
    errorMessage.value = 'Invalid username or password'
    return
  }
  
  // Remove password from user object before storing
  const { password: _, ...userWithoutPassword } = user
  authStore.login(userWithoutPassword)
  
  // Redirect based on role
  router.push(`/${user.role}`)
}
</script>
