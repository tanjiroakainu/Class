<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Admin Dashboard - Class Scheduling System</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="card hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/admin/classes')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Total Classes</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.totalClasses }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ stats.activeClasses }} active</p>
          </div>
          <div class="text-4xl">📚</div>
        </div>
      </div>
      
      <div class="card hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/admin/teachers')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Total Teachers</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.totalTeachers }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ stats.activeTeachers }} active</p>
          </div>
          <div class="text-4xl">👨‍🏫</div>
        </div>
      </div>
      
      <div class="card hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/admin/students')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Total Students</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.totalStudents }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ stats.activeStudents }} active</p>
          </div>
          <div class="text-4xl">👨‍🎓</div>
        </div>
      </div>
      
      <div class="card hover:shadow-lg transition-shadow cursor-pointer" @click="$router.push('/admin/assignments')">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Student Assignments</p>
            <p class="text-3xl font-bold text-primary-700">{{ stats.totalAssignments }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ stats.activeAssignments }} active</p>
          </div>
          <div class="text-4xl">✅</div>
        </div>
      </div>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <Chart
        title="System Statistics Trend"
        subtitle="Overview of classes, teachers, students, and assignments"
        :data="systemStatsChart"
        :height="250"
      />
      <Chart
        title="Assignment Status"
        subtitle="Active vs Total assignments"
        :data="assignmentStatusChart"
        :height="250"
      />
    </div>
    
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div class="card">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold">Recent Classes</h2>
          <RouterLink to="/admin/classes" class="text-primary-700 text-sm hover:underline">View All</RouterLink>
        </div>
        <div class="space-y-3">
          <div v-for="classItem in recentClasses" :key="classItem.id" class="border-b pb-3 last:border-0">
            <div class="flex justify-between items-start">
              <div>
                <p class="font-medium text-gray-900">{{ classItem.code }} - {{ classItem.name }}</p>
                <p class="text-sm text-gray-600">{{ classItem.teacherName }}</p>
                <p class="text-xs text-gray-500 mt-1">
                  {{ classItem.assignedStudents.length }} students assigned
                  <span v-if="classItem.schedule.length > 0" class="ml-2">
                    • {{ classItem.schedule.length }} schedule slot(s)
                  </span>
                </p>
              </div>
            </div>
          </div>
          <p v-if="recentClasses.length === 0" class="text-gray-500 text-sm">No classes created yet</p>
        </div>
      </div>
      
      <div class="card">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-bold">Recent Assignments</h2>
          <RouterLink to="/admin/assignments" class="text-primary-700 text-sm hover:underline">View All</RouterLink>
        </div>
        <div class="space-y-3">
          <div v-for="assignment in recentAssignments" :key="assignment.id" class="border-b pb-3 last:border-0">
            <p class="font-medium text-gray-900">{{ assignment.studentName }}</p>
            <p class="text-sm text-gray-600">{{ assignment.classCode }} - {{ assignment.className }}</p>
            <p class="text-xs text-gray-500 mt-1">Assigned: {{ assignment.assignedAt }}</p>
          </div>
          <p v-if="recentAssignments.length === 0" class="text-gray-500 text-sm">No assignments yet</p>
        </div>
      </div>
      
      <div class="card">
        <h2 class="text-xl font-bold mb-4">Quick Actions</h2>
        <div class="space-y-3">
          <RouterLink to="/admin/classes" class="block btn-primary text-center">
            Create New Class
          </RouterLink>
          <RouterLink to="/admin/assignments" class="block btn-secondary text-center">
            Assign Students to Classes
          </RouterLink>
          <RouterLink to="/admin/users" class="block btn-secondary text-center">
            Manage Users
          </RouterLink>
          <RouterLink to="/admin/schedules" class="block btn-secondary text-center">
            View All Schedules
          </RouterLink>
        </div>
      </div>
    </div>
    
    <div class="card">
      <h2 class="text-xl font-bold mb-4">Schedule Overview</h2>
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
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useClassesStore } from '@/stores/classes'
import { usersDatabase } from '@/stores/users'
import Chart from '@/components/Chart.vue'
import type { Class, StudentAssignment } from '@/types'

const classesStore = useClassesStore()

const stats = computed(() => {
  const totalClasses = classesStore.classes.length
  const totalTeachers = usersDatabase.value.filter(u => u.role === 'teacher' && u.status !== 'inactive').length
  const totalStudents = usersDatabase.value.filter(u => u.role === 'student' && u.status !== 'inactive').length
  const totalAssignments = classesStore.classes.reduce((sum, c) => sum + (c.assignedStudents?.length || 0), 0)
  
  return {
    totalClasses,
    activeClasses: totalClasses,
    totalTeachers,
    activeTeachers: totalTeachers,
    totalStudents,
    activeStudents: totalStudents,
    totalAssignments,
    activeAssignments: totalAssignments
  }
})

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const recentClasses = computed<Class[]>(() => {
  return classesStore.classes
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0
      return dateB - dateA
    })
    .slice(0, 5)
})

const recentAssignments = computed<StudentAssignment[]>(() => {
  const assignments: StudentAssignment[] = []
  classesStore.classes.forEach(classItem => {
    classItem.assignedStudents?.forEach(studentId => {
      const student = usersDatabase.value.find(u => u.id === studentId && u.role === 'student')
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
    .sort((a, b) => {
      const dateA = new Date(a.assignedAt).getTime()
      const dateB = new Date(b.assignedAt).getTime()
      return dateB - dateA
    })
    .slice(0, 5)
})

const allClasses = computed(() => classesStore.classes)

const getSchedulesForDay = (dayOfWeek: number) => {
  const schedules: Array<{ id: string; classCode: string; time: string; room: string }> = []
  
  allClasses.value.forEach(classItem => {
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

const systemStatsChart = computed(() => {
  return [
    {
      label: 'Classes',
      value: stats.value.totalClasses,
      trend: (stats.value.totalClasses > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Teachers',
      value: stats.value.totalTeachers,
      trend: (stats.value.totalTeachers > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Students',
      value: stats.value.totalStudents,
      trend: (stats.value.totalStudents > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Assignments',
      value: stats.value.totalAssignments,
      trend: (stats.value.totalAssignments > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    }
  ]
})

const assignmentStatusChart = computed(() => {
  return [
    {
      label: 'Active',
      value: stats.value.activeAssignments,
      trend: (stats.value.activeAssignments > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Total',
      value: stats.value.totalAssignments,
      trend: 'neutral' as 'up' | 'down' | 'neutral'
    }
  ]
})
</script>
