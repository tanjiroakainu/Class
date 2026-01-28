<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Student Dashboard - My Schedule</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Assigned Classes</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.assignedClasses }}</p>
            <p class="text-xs text-gray-500 mt-1">by admin</p>
          </div>
          <div class="text-4xl">📚</div>
        </div>
      </div>
      
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Available Classes</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.availableClasses }}</p>
            <p class="text-xs text-gray-500 mt-1">to enroll</p>
          </div>
          <div class="text-4xl">🔍</div>
        </div>
      </div>
      
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Classes Today</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.classesToday }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ todaySchedule.length }} scheduled</p>
          </div>
          <div class="text-4xl">📅</div>
        </div>
      </div>
    </div>
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div class="card">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold">My Assigned Classes</h2>
          <RouterLink to="/student/schedule" class="text-primary-700 text-sm hover:underline">View Schedule</RouterLink>
        </div>
        <div class="space-y-3">
          <div v-for="classItem in assignedClasses" :key="classItem.id" class="border-b pb-3 last:border-0">
            <div class="flex justify-between items-start">
              <div class="flex-1">
                <p class="font-medium text-gray-900">{{ classItem.code }} - {{ classItem.name }}</p>
                <p v-if="classItem.teacherName" class="text-sm text-gray-600 mt-1">
                  <span class="font-semibold">Teacher:</span> {{ classItem.teacherName }}
                </p>
                <p v-else class="text-sm text-gray-400 mt-1 italic">No teacher assigned</p>
                <p class="text-xs text-gray-500 mt-1">
                  <span v-if="classItem.schedule.length > 0">
                    Schedule: 
                    <span v-for="(schedule, idx) in classItem.schedule" :key="schedule.id">
                      {{ getDayName(schedule.dayOfWeek) }} {{ schedule.startTime }}-{{ schedule.endTime }}
                      <span v-if="schedule.room"> ({{ schedule.room }})</span>
                      <span v-if="idx < classItem.schedule.length - 1">, </span>
                    </span>
                  </span>
                  <span v-else>No schedule set</span>
                </p>
              </div>
              <span class="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                Assigned
              </span>
            </div>
          </div>
          <p v-if="assignedClasses.length === 0" class="text-gray-500 text-sm">No classes assigned by admin yet</p>
        </div>
      </div>
      
      <div class="card">
        <h2 class="text-xl font-bold mb-4">Today's Schedule</h2>
        <div class="space-y-3">
          <div v-for="schedule in todaySchedule" :key="schedule.id" class="border-b pb-3 last:border-0">
            <p class="font-medium text-gray-900">{{ schedule.className }}</p>
            <p class="text-sm text-gray-600">{{ schedule.time }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ schedule.room }} • {{ schedule.teacher }}</p>
          </div>
          <p v-if="todaySchedule.length === 0" class="text-gray-500 text-sm">No classes scheduled for today</p>
        </div>
      </div>
    </div>
    
    <div class="card">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold">Weekly Schedule Overview</h2>
        <RouterLink to="/student/schedule" class="text-primary-700 text-sm hover:underline">View Full Schedule</RouterLink>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-7 gap-4">
        <div v-for="(day, index) in daysOfWeek" :key="index" class="border rounded-lg p-3">
          <h3 class="font-semibold text-sm mb-2">{{ day }}</h3>
          <div class="space-y-2">
            <div
              v-for="schedule in getSchedulesForDay(index)"
              :key="schedule.id"
              class="text-xs bg-primary-100 p-2 rounded"
            >
              <p class="font-medium">{{ schedule.classCode }}</p>
              <p class="text-gray-600">{{ schedule.time }}</p>
              <p class="text-gray-500">{{ schedule.room }}</p>
            </div>
            <p v-if="getSchedulesForDay(index).length === 0" class="text-xs text-gray-400">No classes</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { Class } from '@/types'

const stats = ref({
  assignedClasses: 0,
  availableClasses: 15,
  classesToday: 0
})

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const assignedClasses = ref<Class[]>([])

const todaySchedule = computed(() => {
  const today = new Date().getDay()
  const schedules: Array<{ id: string; className: string; time: string; room: string; teacher: string }> = []
  
  assignedClasses.value.forEach(classItem => {
    classItem.schedule.forEach(schedule => {
      if (schedule.dayOfWeek === today) {
        schedules.push({
          id: schedule.id,
          className: `${classItem.code} - ${classItem.name}`,
          time: `${schedule.startTime} - ${schedule.endTime}`,
          room: schedule.room || 'TBA',
          teacher: classItem.teacherName
        })
      }
    })
  })
  
  return schedules.sort((a, b) => a.time.localeCompare(b.time))
})

const getDayName = (dayOfWeek: number) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return days[dayOfWeek] || 'Unknown'
}

const getSchedulesForDay = (dayOfWeek: number) => {
  const schedules: Array<{ id: string; classCode: string; time: string; room: string }> = []
  
  assignedClasses.value.forEach(classItem => {
    classItem.schedule.forEach(schedule => {
      if (schedule.dayOfWeek === dayOfWeek) {
        schedules.push({
          id: schedule.id,
          classCode: classItem.code,
          time: `${schedule.startTime}-${schedule.endTime}`,
          room: schedule.room || 'TBA'
        })
      }
    })
  })
  
  return schedules.sort((a, b) => a.time.localeCompare(b.time))
}
</script>
