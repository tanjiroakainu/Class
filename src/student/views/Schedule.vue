<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">My Schedule</h1>
    
    <div class="mb-4 p-4 bg-blue-50 rounded-lg">
      <p class="text-sm text-blue-800">
        <strong>Note:</strong> This schedule shows classes assigned to you by admin. All schedules are created by admin.
      </p>
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Day</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="schedule in weeklySchedule" :key="schedule.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {{ schedule.day }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ schedule.startTime }} - {{ schedule.endTime }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ schedule.className }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ schedule.teacherName }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ schedule.room || 'TBA' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div v-if="weeklySchedule.length === 0" class="text-center py-12 text-gray-500">
        No schedule available. You need to be assigned to classes by admin to see your schedule.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useClassesStore } from '@/stores/classes'
import type { Class } from '@/types'

const authStore = useAuthStore()
const classesStore = useClassesStore()

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

interface ScheduleItem {
  id: string
  day: string
  dayOfWeek: number
  startTime: string
  endTime: string
  className: string
  teacherName: string
  room?: string
}

// Get classes where the current student is assigned
const enrolledClasses = computed<Class[]>(() => {
  const currentStudentId = authStore.user?.id
  if (!currentStudentId) return []
  
  // Filter classes where the student ID is in assignedStudents array
  return classesStore.classes.filter(classItem => 
    classItem.assignedStudents?.includes(currentStudentId)
  )
})

const weeklySchedule = computed<ScheduleItem[]>(() => {
  const schedules: ScheduleItem[] = []
  
  enrolledClasses.value.forEach(classItem => {
    classItem.schedule.forEach(schedule => {
      schedules.push({
        id: schedule.id,
        day: daysOfWeek[schedule.dayOfWeek],
        dayOfWeek: schedule.dayOfWeek,
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        className: `${classItem.code} - ${classItem.name}`,
        teacherName: classItem.teacherName,
        room: schedule.room
      })
    })
  })
  
  return schedules.sort((a, b) => {
    if (a.dayOfWeek !== b.dayOfWeek) {
      return a.dayOfWeek - b.dayOfWeek
    }
    return a.startTime.localeCompare(b.startTime)
  })
})
</script>
