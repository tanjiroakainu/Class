<template>
  <aside 
    ref="sidebarRef"
    class="fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white shadow-md min-h-screen transform transition-transform duration-300 ease-in-out -translate-x-full lg:translate-x-0"
  >
    <div class="flex items-center justify-between p-4 lg:hidden border-b">
      <h2 class="text-lg font-semibold text-primary-700">Menu</h2>
      <button @click="closeSidebar" class="p-2 rounded-lg hover:bg-gray-100">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>
    <nav class="p-4">
      <ul class="space-y-2">
        <li v-for="item in menuItems" :key="item.name">
          <RouterLink
            :to="item.path"
            @click="closeSidebar"
            class="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-primary-200 hover:text-primary-700 transition-colors"
            :class="{ 'bg-primary-200 text-primary-800 font-semibold': $route.path === item.path }"
          >
            <span class="mr-3">{{ item.icon }}</span>
            <span class="text-sm lg:text-base">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </aside>
  <!-- Overlay for mobile -->
  <div 
    ref="overlayRef"
    @click="closeSidebar"
    class="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden hidden"
  ></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const sidebarRef = ref<HTMLElement | null>(null)
const overlayRef = ref<HTMLElement | null>(null)
const route = useRoute()

const openSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.classList.remove('-translate-x-full')
    sidebarRef.value.classList.add('translate-x-0')
  }
  if (overlayRef.value) {
    overlayRef.value.classList.remove('hidden')
  }
}

const closeSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.classList.add('-translate-x-full')
    sidebarRef.value.classList.remove('translate-x-0')
  }
  if (overlayRef.value) {
    overlayRef.value.classList.add('hidden')
  }
}

// Listen for toggle events
onMounted(() => {
  window.addEventListener('toggle-sidebar', openSidebar)
})

// Close sidebar on route change
watch(() => route.path, () => {
  if (window.innerWidth < 1024) {
    closeSidebar()
  }
})

onUnmounted(() => {
  window.removeEventListener('toggle-sidebar', openSidebar)
})

interface MenuItem {
  name: string
  path: string
  label: string
  icon: string
}

const menuItems = computed<MenuItem[]>(() => {
  const role = authStore.userRole
  
  if (role === 'admin') {
    return [
      { name: 'dashboard', path: '/admin', label: 'Dashboard', icon: '📊' },
      { name: 'classes', path: '/admin/classes', label: 'Classes', icon: '📚' },
      { name: 'assignments', path: '/admin/assignments', label: 'Student Assignments', icon: '✅' },
      { name: 'teacher-assignments', path: '/admin/teacher-assignments', label: 'Teacher Assignments', icon: '👨‍🏫' },
      { name: 'teachers', path: '/admin/teachers', label: 'Teachers', icon: '👨‍🏫' },
      { name: 'students', path: '/admin/students', label: 'Students', icon: '👨‍🎓' },
      { name: 'users', path: '/admin/users', label: 'User Management', icon: '👥' },
      { name: 'schedules', path: '/admin/schedules', label: 'Schedules', icon: '📅' }
    ]
  } else if (role === 'teacher') {
    return [
      { name: 'dashboard', path: '/teacher', label: 'Dashboard', icon: '📊' },
      { name: 'classes', path: '/teacher/classes', label: 'My Classes', icon: '📚' },
      { name: 'schedule', path: '/teacher/schedule', label: 'Schedule', icon: '📅' },
      { name: 'students', path: '/teacher/students', label: 'Students', icon: '👨‍🎓' }
    ]
  } else if (role === 'student') {
    return [
      { name: 'dashboard', path: '/student', label: 'Dashboard', icon: '📊' },
      { name: 'classes', path: '/student/classes', label: 'Available Classes', icon: '📚' },
      { name: 'schedule', path: '/student/schedule', label: 'My Schedule', icon: '📅' },
      { name: 'enrollments', path: '/student/enrollments', label: 'Enrollments', icon: '✅' }
    ]
  }
  
  return []
})
</script>
