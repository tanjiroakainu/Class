<template>
  <div>
    <h1 class="text-3xl font-bold mb-8">My Classes</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="classItem in myClasses" :key="classItem.id" class="card hover:shadow-lg transition-shadow">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="text-xl font-bold text-primary-700">{{ classItem.code }}</h3>
            <p class="text-gray-700 font-medium">{{ classItem.name }}</p>
          </div>
        </div>
        
        <div class="space-y-2 mb-4">
          <div class="flex items-center text-sm text-gray-600">
            <span class="mr-2">👨‍🎓</span>
            <span>{{ classItem.assignedStudents?.length || 0 }} students assigned by admin</span>
          </div>
          <div v-if="classItem.schedule.length > 0" class="text-sm text-gray-600">
            <span class="mr-2">📅</span>
            <span>{{ classItem.schedule.length }} schedule(s) created by admin</span>
          </div>
          <div v-if="classItem.schedule.length > 0" class="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded">
            <div v-for="schedule in classItem.schedule" :key="schedule.id" class="mb-1">
              {{ getDayName(schedule.dayOfWeek) }}: {{ schedule.startTime }}-{{ schedule.endTime }}
              <span v-if="schedule.room" class="text-gray-400">({{ schedule.room }})</span>
            </div>
          </div>
          <div v-else class="text-xs text-gray-400 italic">
            No schedule created by admin yet
          </div>
        </div>
        
        <div class="flex gap-2">
          <RouterLink :to="`/teacher/classes/${classItem.id}`" class="btn-primary flex-1 text-center text-sm">
            View Details
          </RouterLink>
        </div>
      </div>
    </div>
    
    <div v-if="myClasses.length === 0" class="card text-center py-12">
      <p class="text-gray-500 text-lg">No classes assigned yet</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useClassesStore } from '@/stores/classes'
import type { Class } from '@/types'

const authStore = useAuthStore()
const classesStore = useClassesStore()

// Get classes assigned to current teacher by admin
const myClasses = computed<Class[]>(() => {
  const currentTeacherId = authStore.user?.id
  if (!currentTeacherId) return []
  
  // Filter classes where the teacher ID matches the current teacher
  return classesStore.classes.filter(classItem => 
    classItem.teacherId === currentTeacherId
  )
})

const getDayName = (dayOfWeek: number) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[dayOfWeek] || 'Unknown'
}
</script>
