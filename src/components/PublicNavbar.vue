<template>
  <nav class="bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center">
          <RouterLink to="/" class="text-lg sm:text-xl font-bold text-primary-700 truncate">
            <span class="hidden sm:inline">Class Scheduling System</span>
            <span class="sm:hidden">CSS</span>
          </RouterLink>
        </div>
        <div class="flex items-center gap-2 sm:gap-4">
          <RouterLink 
            to="/login" 
            class="text-gray-700 hover:text-primary-700 font-medium px-2 sm:px-4 py-2 rounded-lg hover:bg-primary-100 transition-colors text-sm"
            :class="{ 'text-primary-700 bg-primary-100': $route.name === 'login' }"
          >
            Login
          </RouterLink>
          <RouterLink 
            to="/register" 
            class="btn-primary text-xs sm:text-sm px-3 sm:px-4"
            :class="{ 'bg-primary-800': $route.name === 'register' }"
          >
            Register
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
