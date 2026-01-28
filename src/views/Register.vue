<template>
  <div class="min-h-screen bg-gray-50">
    <PublicNavbar />
    <div class="flex items-center justify-center px-4 py-8 sm:py-16">
    <div class="max-w-md w-full">
      <div class="card">
        <h2 class="text-2xl font-bold text-center mb-6">Student Registration</h2>
        <p class="text-sm text-gray-600 text-center mb-6">
          Register as a student to access the Class Scheduling System
        </p>
        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              v-model="formData.name"
              type="text"
              class="input-field"
              placeholder="Enter your full name"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              v-model="formData.email"
              type="email"
              class="input-field"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Student ID</label>
            <input
              v-model="formData.studentId"
              type="text"
              class="input-field"
              placeholder="Enter your student ID"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              v-model="formData.username"
              type="text"
              class="input-field"
              placeholder="Choose a username"
              required
            />
            <p class="text-xs text-gray-500 mt-1">This will be used to login</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              v-model="formData.password"
              type="password"
              class="input-field"
              placeholder="Choose a password"
              required
              minlength="6"
            />
            <p class="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
            <input
              v-model="formData.confirmPassword"
              type="password"
              class="input-field"
              placeholder="Confirm your password"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Year (Optional)</label>
            <select v-model.number="formData.year" class="input-field">
              <option :value="undefined">Select Year</option>
              <option :value="1">Year 1</option>
              <option :value="2">Year 2</option>
              <option :value="3">Year 3</option>
              <option :value="4">Year 4</option>
            </select>
          </div>
          <div v-if="errorMessage" class="text-red-600 text-sm text-center">
            {{ errorMessage }}
          </div>
          <div v-if="successMessage" class="text-green-600 text-sm text-center">
            {{ successMessage }}
          </div>
          <button type="submit" class="btn-primary w-full">Register</button>
          <div class="text-center mt-4">
            <p class="text-sm text-gray-600">
              Already have an account?
              <RouterLink to="/login" class="text-primary-700 hover:underline font-medium">
                Login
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
import { addUser, userExists } from '@/stores/users'
import PublicNavbar from '@/components/PublicNavbar.vue'

const router = useRouter()

const formData = ref({
  name: '',
  email: '',
  studentId: '',
  username: '',
  password: '',
  confirmPassword: '',
  year: undefined as number | undefined
})

const errorMessage = ref('')
const successMessage = ref('')

const handleRegister = () => {
  errorMessage.value = ''
  successMessage.value = ''
  
  // Validation
  if (formData.value.password !== formData.value.confirmPassword) {
    errorMessage.value = 'Passwords do not match'
    return
  }
  
  if (formData.value.password.length < 6) {
    errorMessage.value = 'Password must be at least 6 characters'
    return
  }
  
  if (userExists(formData.value.username, formData.value.email)) {
    errorMessage.value = 'Username or email already exists'
    return
  }
  
  // Create new student user
  const newUser = {
    id: Date.now().toString(),
    name: formData.value.name,
    email: formData.value.email,
    username: formData.value.username,
    role: 'student' as const,
    password: formData.value.password,
    status: 'active' as const,
    createdAt: new Date().toISOString().split('T')[0]
  }
  
  addUser(newUser)
  
  successMessage.value = 'Registration successful! Redirecting to login...'
  
  // Redirect to login after 2 seconds
  setTimeout(() => {
    router.push('/login')
  }, 2000)
}
</script>
