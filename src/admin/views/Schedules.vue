<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Class Schedules Management</h1>
    
    <div class="mb-4 p-4 bg-blue-50 rounded-lg">
      <p class="text-sm text-blue-800">
        <strong>Note:</strong> View all schedules created for classes. To create or edit schedules, go to Classes and edit the class.
      </p>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Chart
        title="Schedules by Day"
        subtitle="Number of schedule slots per day"
        :data="schedulesByDayChart"
        :height="250"
      />
      <Chart
        title="Schedules by Class"
        subtitle="Number of schedules per class"
        :data="schedulesByClassChart"
        :height="250"
      />
    </div>
    
    <div class="card mb-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Class</label>
          <select v-model="selectedClassId" class="input-field">
            <option value="">All Classes</option>
            <option v-for="classItem in classesStore.classes" :key="classItem.id" :value="classItem.id">
              {{ classItem.code }} - {{ classItem.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Teacher</label>
          <select v-model="selectedTeacherId" class="input-field">
            <option value="">All Teachers</option>
            <option v-for="teacher in uniqueTeachers" :key="teacher.id" :value="teacher.id">
              {{ teacher.name }}
            </option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Teacher</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Day</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Room</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Semester</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="schedule in filteredSchedules" :key="schedule.id" class="hover:bg-gray-50">
              <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                <div class="font-semibold">{{ getClassName(schedule.classId) }}</div>
                <div class="text-xs text-gray-500 sm:hidden mt-1">👨‍🏫 {{ getTeacherName(schedule.classId) }}</div>
              </td>
              <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                {{ getTeacherName(schedule.classId) }}
              </td>
              <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ getDayName(schedule.dayOfWeek) }}
              </td>
              <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ schedule.startTime }} - {{ schedule.endTime }}
              </td>
              <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                {{ schedule.room || 'TBA' }}
              </td>
              <td class="px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden lg:table-cell">
                {{ getSemester(schedule.classId) || 'N/A' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div v-if="filteredSchedules.length === 0" class="text-center py-12 text-gray-500">
        <p class="text-lg mb-2">No schedules found</p>
        <p class="text-sm">Create schedules by editing classes in the Classes section.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useClassesStore } from '@/stores/classes'
import Chart from '@/components/Chart.vue'
import type { ClassSchedule } from '@/types'

const classesStore = useClassesStore()
const selectedClassId = ref('')
const selectedTeacherId = ref('')

interface ScheduleWithClass extends ClassSchedule {
  classId: string
}

// Get all schedules from all classes
const allSchedules = computed<ScheduleWithClass[]>(() => {
  const schedules: ScheduleWithClass[] = []
  classesStore.classes.forEach(classItem => {
    classItem.schedule.forEach(schedule => {
      schedules.push({ ...schedule, classId: classItem.id })
    })
  })
  return schedules.sort((a, b) => {
    // Sort by day first, then by start time
    if (a.dayOfWeek !== b.dayOfWeek) {
      return a.dayOfWeek - b.dayOfWeek
    }
    return a.startTime.localeCompare(b.startTime)
  })
})

const schedulesByDayChart = computed(() => {
  const dayCounts: Record<number, number> = {}
  allSchedules.value.forEach(schedule => {
    dayCounts[schedule.dayOfWeek] = (dayCounts[schedule.dayOfWeek] || 0) + 1
  })
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return Object.entries(dayCounts)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([day, count]) => ({
      label: dayNames[Number(day)] || 'Unknown',
      value: count,
      trend: (count > 2 ? 'up' : count > 0 ? 'neutral' : 'down') as 'up' | 'down' | 'neutral'
    }))
})

const schedulesByClassChart = computed(() => {
  const classCounts: Record<string, number> = {}
  classesStore.classes.forEach(classItem => {
    if (classItem.schedule.length > 0) {
      classCounts[classItem.code] = classItem.schedule.length
    }
  })
  
  return Object.entries(classCounts)
    .slice(0, 8) // Limit to top 8 classes for better visualization
    .map(([classCode, count]) => ({
      label: classCode,
      value: count,
      trend: (count > 2 ? 'up' : count > 0 ? 'neutral' : 'down') as 'up' | 'down' | 'neutral'
    }))
    .sort((a, b) => b.value - a.value)
})

// Get unique teachers for filter
const uniqueTeachers = computed(() => {
  const teachersMap = new Map()
  classesStore.classes.forEach(classItem => {
    if (classItem.teacherId && classItem.teacherName) {
      if (!teachersMap.has(classItem.teacherId)) {
        teachersMap.set(classItem.teacherId, {
          id: classItem.teacherId,
          name: classItem.teacherName
        })
      }
    }
  })
  return Array.from(teachersMap.values())
})

const filteredSchedules = computed(() => {
  let filtered = allSchedules.value
  
  if (selectedClassId.value) {
    filtered = filtered.filter(s => s.classId === selectedClassId.value)
  }
  
  if (selectedTeacherId.value) {
    filtered = filtered.filter(s => {
      const classItem = classesStore.classes.find(c => c.id === s.classId)
      return classItem?.teacherId === selectedTeacherId.value
    })
  }
  
  return filtered
})

const getClassName = (classId: string) => {
  const classItem = classesStore.classes.find(c => c.id === classId)
  return classItem ? `${classItem.code} - ${classItem.name}` : 'Unknown'
}

const getTeacherName = (classId: string) => {
  const classItem = classesStore.classes.find(c => c.id === classId)
  return classItem?.teacherName || 'No teacher assigned'
}

const getSemester = (classId: string) => {
  const classItem = classesStore.classes.find(c => c.id === classId)
  return classItem?.semester
}

const getDayName = (dayOfWeek: number) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[dayOfWeek] || 'Unknown'
}
</script>
