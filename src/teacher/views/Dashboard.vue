<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Teacher Dashboard - My Classes & Schedule</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">My Classes</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.myClasses }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ stats.totalStudents }} total students</p>
          </div>
          <div class="text-4xl">📚</div>
        </div>
      </div>
      
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Assigned Students</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.assignedStudents }}</p>
            <p class="text-xs text-gray-500 mt-1">by admin</p>
          </div>
          <div class="text-4xl">👨‍🎓</div>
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
          <h2 class="text-xl font-bold">My Classes (Assigned by Admin)</h2>
          <RouterLink to="/teacher/classes" class="text-primary-700 text-sm hover:underline">View All</RouterLink>
        </div>
        <div class="space-y-3">
          <div v-for="classItem in myClasses" :key="classItem.id" class="border-b pb-3 last:border-0">
            <div class="flex justify-between items-start">
              <div class="flex-1">
                <p class="font-medium text-gray-900">{{ classItem.code }} - {{ classItem.name }}</p>
                <p class="text-sm text-gray-600 mt-1">
                  {{ classItem.assignedStudents?.length || 0 }} students assigned by admin
                </p>
                <p class="text-xs text-gray-500 mt-1">
                  <span v-if="classItem.schedule.length > 0">
                    Schedule (created by admin): 
                    <span v-for="(schedule, idx) in classItem.schedule" :key="schedule.id">
                      {{ getDayName(schedule.dayOfWeek) }} {{ schedule.startTime }}-{{ schedule.endTime }}
                      <span v-if="schedule.room" class="text-gray-400">({{ schedule.room }})</span>
                      <span v-if="idx < classItem.schedule.length - 1">, </span>
                    </span>
                  </span>
                  <span v-else class="text-gray-400">No schedule created by admin yet</span>
                </p>
              </div>
            </div>
          </div>
          <p v-if="myClasses.length === 0" class="text-gray-500 text-sm">No classes assigned by admin</p>
        </div>
      </div>
      
      <div class="card">
        <h2 class="text-xl font-bold mb-4">Today's Schedule (Created by Admin)</h2>
        <div class="space-y-3">
          <div v-for="schedule in todaySchedule" :key="schedule.id" class="border-b pb-3 last:border-0">
            <p class="font-medium text-gray-900">{{ schedule.className }}</p>
            <p class="text-sm text-gray-600">{{ schedule.time }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ schedule.room }}</p>
          </div>
          <p v-if="todaySchedule.length === 0" class="text-gray-500 text-sm">No classes scheduled for today</p>
        </div>
      </div>
    </div>
    
    <div class="card">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold">Assigned Students by Admin</h2>
        <RouterLink to="/teacher/students" class="text-primary-700 text-sm hover:underline">View All</RouterLink>
      </div>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="assignment in assignedStudents" :key="assignment.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ assignment.studentName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ assignment.studentEmail }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ assignment.classCode }} - {{ assignment.className }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 py-1 text-xs font-semibold rounded-full"
                  :class="{
                    'bg-blue-100 text-blue-800': assignment.status === 'assigned',
                    'bg-green-100 text-green-800': assignment.status === 'active'
                  }"
                >
                  {{ assignment.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="assignedStudents.length === 0" class="text-center py-8 text-gray-500">
        No students assigned yet by admin
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useClassesStore } from '@/stores/classes'
import { usersDatabase } from '@/stores/users'
import type { Class, StudentAssignment } from '@/types'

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

// Calculate stats from actual data
const stats = computed(() => {
  const totalStudents = myClasses.value.reduce((sum, classItem) => 
    sum + (classItem.assignedStudents?.length || 0), 0
  )
  
  const today = new Date().getDay()
  const classesToday = myClasses.value.filter(classItem => 
    classItem.schedule.some(s => s.dayOfWeek === today)
  ).length
  
  return {
    myClasses: myClasses.value.length,
    totalStudents,
    assignedStudents: totalStudents,
    classesToday
  }
})

// Get assigned students from classes
const assignedStudents = computed<StudentAssignment[]>(() => {
  const assignments: StudentAssignment[] = []
  const currentTeacherId = authStore.user?.id
  if (!currentTeacherId) return []
  
  myClasses.value.forEach(classItem => {
    classItem.assignedStudents?.forEach(studentId => {
      const student = usersDatabase.value.find(u => u.id === studentId)
      if (student) {
        assignments.push({
          id: `${classItem.id}-${studentId}`,
          studentId: student.id,
          studentName: student.name,
          studentEmail: student.email,
          classId: classItem.id,
          className: classItem.name,
          classCode: classItem.code,
          teacherId: classItem.teacherId,
          teacherName: classItem.teacherName,
          assignedAt: classItem.createdAt || new Date().toISOString().split('T')[0],
          assignedBy: 'admin',
          status: 'active'
        })
      }
    })
  })
  
  return assignments
})

const todaySchedule = computed(() => {
  const today = new Date().getDay()
  const schedules: Array<{ id: string; className: string; time: string; room: string }> = []
  
  myClasses.value.forEach(classItem => {
    classItem.schedule.forEach(schedule => {
      if (schedule.dayOfWeek === today) {
        schedules.push({
          id: schedule.id,
          className: `${classItem.code} - ${classItem.name}`,
          time: `${schedule.startTime} - ${schedule.endTime}`,
          room: schedule.room || 'TBA'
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
</script>
