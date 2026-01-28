<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-700 to-primary-900 relative overflow-hidden">
    <FloatingParticles />
    <PublicNavbar />
    <div class="max-w-7xl mx-auto px-4 py-16 relative z-10">
      <!-- Hero Section -->
      <div class="text-center mb-16">
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
          Class Scheduling System
        </h1>
        <p class="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
          Streamline your educational institution's class management and scheduling
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <RouterLink 
            to="/login" 
            class="bg-white text-primary-700 hover:bg-primary-100 px-8 py-3 rounded-lg font-semibold text-lg shadow-lg transition-all transform hover:scale-105 w-full sm:w-auto"
          >
            Login
          </RouterLink>
          <RouterLink 
            to="/register" 
            class="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 px-8 py-3 rounded-lg font-semibold text-lg border-2 border-white/30 transition-all transform hover:scale-105 w-full sm:w-auto"
          >
            Register as Student
          </RouterLink>
        </div>
      </div>

      <!-- System Context Section -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 mb-12 shadow-xl border border-white/20">
        <h2 class="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">What is Class Scheduling System?</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div class="bg-white/20 rounded-lg p-6 hover:bg-white/25 transition-all transform hover:scale-105">
            <h3 class="text-xl font-semibold text-white mb-4">📚 System Overview</h3>
            <p class="text-gray-200 leading-relaxed text-sm sm:text-base">
              The Class Scheduling System is a comprehensive web-based platform designed to manage and organize 
              academic schedules for educational institutions. It provides a centralized solution for administrators, 
              teachers, and students to efficiently handle class assignments, schedules, and enrollments.
            </p>
          </div>
          <div class="bg-white/20 rounded-lg p-6 hover:bg-white/25 transition-all transform hover:scale-105">
            <h3 class="text-xl font-semibold text-white mb-4">🎯 Core Purpose</h3>
            <p class="text-gray-200 leading-relaxed text-sm sm:text-base">
              Our system eliminates scheduling conflicts, simplifies student-class assignments, and provides 
              real-time visibility into class availability and schedules. It ensures optimal resource utilization 
              and enhances the overall educational experience for all stakeholders.
            </p>
          </div>
        </div>
      </div>

      <!-- How It Works Section -->
      <div class="bg-white rounded-2xl p-6 sm:p-8 mb-12 shadow-xl">
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center">How It Works</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div class="text-center hover:transform hover:scale-105 transition-all">
            <div class="bg-primary-200 rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span class="text-3xl sm:text-4xl">👨‍💼</span>
            </div>
            <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Admin Management</h3>
            <p class="text-sm sm:text-base text-gray-600">
              Administrators create classes, assign teachers, manage student enrollments, and set up schedules. 
              They have full control over the system with user management capabilities.
            </p>
          </div>
          <div class="text-center hover:transform hover:scale-105 transition-all">
            <div class="bg-primary-200 rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span class="text-3xl sm:text-4xl">👨‍🏫</span>
            </div>
            <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Teacher Dashboard</h3>
            <p class="text-sm sm:text-base text-gray-600">
              Teachers view their assigned classes, see students assigned by admin, check their teaching schedules, 
              and monitor class enrollment status.
            </p>
          </div>
          <div class="text-center hover:transform hover:scale-105 transition-all">
            <div class="bg-primary-200 rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span class="text-3xl sm:text-4xl">👨‍🎓</span>
            </div>
            <h3 class="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Student Portal</h3>
            <p class="text-sm sm:text-base text-gray-600">
              Students can view classes assigned to them by admin, browse available classes, check their weekly 
              schedules, and manage their enrollments.
            </p>
          </div>
        </div>
      </div>

      <!-- Key Features Section -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 mb-12 shadow-xl border border-white/20">
        <h2 class="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">Key Features</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div class="bg-white/20 rounded-lg p-4 sm:p-6 text-center hover:bg-white/25 transition-all transform hover:scale-105">
            <div class="text-3xl sm:text-4xl mb-3">📅</div>
            <h4 class="font-semibold text-white mb-2 text-sm sm:text-base">Schedule Management</h4>
            <p class="text-xs sm:text-sm text-gray-200">Create and manage class schedules with multiple time slots</p>
          </div>
          <div class="bg-white/20 rounded-lg p-4 sm:p-6 text-center hover:bg-white/25 transition-all transform hover:scale-105">
            <div class="text-3xl sm:text-4xl mb-3">✅</div>
            <h4 class="font-semibold text-white mb-2 text-sm sm:text-base">Student Assignment</h4>
            <p class="text-xs sm:text-sm text-gray-200">Admin assigns students to classes with teacher oversight</p>
          </div>
          <div class="bg-white/20 rounded-lg p-4 sm:p-6 text-center hover:bg-white/25 transition-all transform hover:scale-105">
            <div class="text-3xl sm:text-4xl mb-3">👥</div>
            <h4 class="font-semibold text-white mb-2 text-sm sm:text-base">User Management</h4>
            <p class="text-xs sm:text-sm text-gray-200">Comprehensive user management for all roles</p>
          </div>
          <div class="bg-white/20 rounded-lg p-4 sm:p-6 text-center hover:bg-white/25 transition-all transform hover:scale-105">
            <div class="text-3xl sm:text-4xl mb-3">📊</div>
            <h4 class="font-semibold text-white mb-2 text-sm sm:text-base">Analytics & Reports</h4>
            <p class="text-xs sm:text-sm text-gray-200">Visual charts and statistics for data insights</p>
          </div>
        </div>
      </div>

      <!-- Usage Flow Section -->
      <div class="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center">System Usage Flow</h2>
        <div class="space-y-4 sm:space-y-6">
          <div class="flex items-start gap-3 sm:gap-4 hover:transform hover:scale-[1.02] transition-all">
            <div class="bg-primary-700 text-white rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold flex-shrink-0 text-sm sm:text-base shadow-lg">1</div>
            <div>
              <h4 class="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Admin Creates Classes</h4>
              <p class="text-gray-600 text-xs sm:text-sm">Administrators create classes with details like code, name, teacher assignment, schedule slots, and capacity limits.</p>
            </div>
          </div>
          <div class="flex items-start gap-3 sm:gap-4 hover:transform hover:scale-[1.02] transition-all">
            <div class="bg-primary-700 text-white rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold flex-shrink-0 text-sm sm:text-base shadow-lg">2</div>
            <div>
              <h4 class="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Admin Assigns Students</h4>
              <p class="text-gray-600 text-xs sm:text-sm">Administrators assign students to specific classes, ensuring proper class distribution and capacity management.</p>
            </div>
          </div>
          <div class="flex items-start gap-3 sm:gap-4 hover:transform hover:scale-[1.02] transition-all">
            <div class="bg-primary-700 text-white rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold flex-shrink-0 text-sm sm:text-base shadow-lg">3</div>
            <div>
              <h4 class="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Teachers View Assignments</h4>
              <p class="text-gray-600 text-xs sm:text-sm">Teachers can see all students assigned to their classes by admin, along with class schedules and details.</p>
            </div>
          </div>
          <div class="flex items-start gap-3 sm:gap-4 hover:transform hover:scale-[1.02] transition-all">
            <div class="bg-primary-700 text-white rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold flex-shrink-0 text-sm sm:text-base shadow-lg">4</div>
            <div>
              <h4 class="font-semibold text-gray-800 mb-2 text-sm sm:text-base">Students Access Schedule</h4>
              <p class="text-gray-600 text-xs sm:text-sm">Students view their assigned classes, weekly schedules, and can browse additional available classes.</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Developer Credit Footer -->
      <div class="mt-12 text-center">
        <p class="text-gray-200 text-sm">
          Developed by <span class="font-semibold text-white">raminder jangao</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PublicNavbar from '@/components/PublicNavbar.vue'
import FloatingParticles from '@/components/FloatingParticles.vue'
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 1s ease-out;
}
</style>
