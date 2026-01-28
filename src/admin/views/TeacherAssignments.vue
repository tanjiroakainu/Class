<template>
  <div>
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold">Teacher-Class Assignments</h1>
      <button @click="showAssignmentModal = true" class="btn-primary w-full sm:w-auto">Assign Teacher to Class</button>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Chart
        title="Assignments by Teacher"
        subtitle="Number of classes per teacher"
        :data="assignmentsByTeacherChart"
        :height="250"
      />
      <Chart
        title="Assignments by Class"
        subtitle="Teacher assignments per class"
        :data="assignmentsByClassChart"
        :height="250"
      />
    </div>
    
    <div class="card mb-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Class</label>
          <select v-model="filterClass" class="input-field">
            <option value="">All Classes</option>
            <option v-for="classItem in classesStore.classes" :key="classItem.id" :value="classItem.id">
              {{ classItem.code }} - {{ classItem.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Teacher</label>
          <select v-model="filterTeacher" class="input-field">
            <option value="">All Teachers</option>
            <option v-for="teacher in availableTeachers" :key="teacher.id" :value="teacher.id">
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
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Code</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Email</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Department</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Semester</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="classItem in filteredClasses" :key="classItem.id" class="hover:bg-gray-50">
              <td class="px-3 sm:px-6 py-4 text-sm font-medium text-gray-900">
                <div class="font-semibold">{{ classItem.name }}</div>
                <div class="text-xs text-gray-500 sm:hidden mt-1">{{ classItem.code }}</div>
              </td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{{ classItem.code }}</td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500">
                <div class="font-medium">{{ classItem.teacherName || 'No teacher assigned' }}</div>
                <div class="text-xs text-gray-400 sm:hidden mt-1" v-if="getTeacherEmail(classItem.teacherId)">
                  {{ getTeacherEmail(classItem.teacherId) }}
                </div>
              </td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
                {{ getTeacherEmail(classItem.teacherId) || '-' }}
              </td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
                {{ getTeacherDepartment(classItem.teacherId) || '-' }}
              </td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{{ classItem.semester || 'N/A' }}</td>
              <td class="px-3 sm:px-6 py-4 text-sm font-medium">
                <button
                  @click="assignTeacher(classItem)"
                  class="text-primary-700 hover:text-primary-900 text-xs sm:text-sm"
                >
                  {{ classItem.teacherId ? 'Reassign' : 'Assign' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div v-if="filteredClasses.length === 0" class="text-center py-12 text-gray-500">
        No classes found
      </div>
    </div>
    
    <!-- Modal for Assign Teacher to Class -->
    <div v-if="showAssignmentModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <h2 class="text-2xl font-bold mb-4">Assign Teacher to Class</h2>
        <form @submit.prevent="assignTeacherToClass" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Select Class *</label>
            <select v-model="assignmentForm.classId" class="input-field" required @change="updateClassInfo">
              <option value="">Select Class</option>
              <option v-for="classItem in classesStore.classes" :key="classItem.id" :value="classItem.id">
                {{ classItem.code }} - {{ classItem.name }}
              </option>
            </select>
          </div>
          <div v-if="selectedClassInfo" class="bg-gray-50 p-3 rounded-lg">
            <p class="text-sm text-gray-600"><strong>Current Teacher:</strong> {{ selectedClassInfo.teacherName || 'No teacher assigned' }}</p>
            <p class="text-sm text-gray-600"><strong>Schedule:</strong> 
              <span v-for="(schedule, idx) in selectedClassInfo.schedule" :key="idx" class="mr-2">
                {{ getDayName(schedule.dayOfWeek) }} {{ schedule.startTime }}-{{ schedule.endTime }}
              </span>
              <span v-if="selectedClassInfo.schedule.length === 0" class="text-gray-400">No schedule</span>
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Select Teacher *</label>
            <select v-model="assignmentForm.teacherId" class="input-field" required>
              <option value="">Select Teacher</option>
              <option v-for="teacher in availableTeachers" :key="teacher.id" :value="teacher.id">
                {{ teacher.name }} ({{ teacher.email }})
              </option>
            </select>
            <p v-if="availableTeachers.length === 0" class="text-xs text-red-500 mt-1">
              No teachers available. Please create teacher accounts in User Management first.
            </p>
            <p v-else class="text-xs text-gray-500 mt-1">
              {{ availableTeachers.length }} teacher(s) available
            </p>
          </div>
          <div v-if="selectedTeacherInfo" class="bg-primary-50 p-3 rounded-lg">
            <p class="text-sm text-gray-600"><strong>Name:</strong> {{ selectedTeacherInfo.name }}</p>
            <p class="text-sm text-gray-600"><strong>Email:</strong> {{ selectedTeacherInfo.email }}</p>
            <p class="text-sm text-gray-600" v-if="selectedTeacherInfo.department"><strong>Department:</strong> {{ selectedTeacherInfo.department }}</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3">
            <button type="submit" class="btn-primary flex-1">Assign Teacher</button>
            <button type="button" @click="closeAssignmentModal" class="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useClassesStore } from '@/stores/classes'
import { usersDatabase } from '@/stores/users'
import Chart from '@/components/Chart.vue'
import type { Class } from '@/types'

const classesStore = useClassesStore()
const showAssignmentModal = ref(false)
const filterClass = ref('')
const filterTeacher = ref('')

const assignmentForm = ref({
  classId: '',
  teacherId: ''
})

// Get all teachers from users database - ensure reactivity by accessing .value
const availableTeachers = computed(() => {
  // Access the reactive ref value to ensure Vue tracks changes
  const allUsers = usersDatabase.value
  
  return allUsers
    .filter(user => {
      // Include teachers that are active or have no status (defaults to active)
      const isTeacher = user.role === 'teacher'
      const isActive = user.status === 'active' || user.status === undefined || user.status === null
      return isTeacher && isActive
    })
    .map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      department: (user as any).department || ''
    }))
})

const filteredClasses = computed(() => {
  let filtered = classesStore.classes
  
  if (filterClass.value) {
    filtered = filtered.filter(c => c.id === filterClass.value)
  }
  
  if (filterTeacher.value) {
    filtered = filtered.filter(c => c.teacherId === filterTeacher.value)
  }
  
  return filtered
})

const selectedClassInfo = computed(() => {
  if (!assignmentForm.value.classId) return null
  return classesStore.classes.find(c => c.id === assignmentForm.value.classId) || null
})

const selectedTeacherInfo = computed(() => {
  if (!assignmentForm.value.teacherId) return null
  return availableTeachers.value.find(t => t.id === assignmentForm.value.teacherId) || null
})

const getDayName = (dayOfWeek: number) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return days[dayOfWeek] || 'Unknown'
}

const getTeacherEmail = (teacherId: string) => {
  if (!teacherId) return null
  const teacher = availableTeachers.value.find(t => t.id === teacherId)
  return teacher?.email || null
}

const getTeacherDepartment = (teacherId: string) => {
  if (!teacherId) return null
  const teacher = availableTeachers.value.find(t => t.id === teacherId)
  return teacher?.department || null
}

const updateClassInfo = () => {
  // This will trigger the computed property
}

const assignTeacher = (classItem: Class) => {
  assignmentForm.value.classId = classItem.id
  assignmentForm.value.teacherId = classItem.teacherId || ''
  showAssignmentModal.value = true
}

const assignTeacherToClass = () => {
  const classItem = classesStore.classes.find(c => c.id === assignmentForm.value.classId)
  const teacher = availableTeachers.value.find(t => t.id === assignmentForm.value.teacherId)
  
  if (!classItem || !teacher) return
  
  // Update the class with the teacher assignment
  const updatedClass: Class = {
    ...classItem,
    teacherId: teacher.id,
    teacherName: teacher.name
  }
  
  classesStore.updateClass(classItem.id, updatedClass)
  
  alert('Teacher assigned successfully!')
  closeAssignmentModal()
}

const closeAssignmentModal = () => {
  showAssignmentModal.value = false
  assignmentForm.value = {
    classId: '',
    teacherId: ''
  }
}

const assignmentsByTeacherChart = computed(() => {
  const teacherCounts: Record<string, number> = {}
  classesStore.classes.forEach(classItem => {
    if (classItem.teacherId) {
      const teacherName = classItem.teacherName || 'Unknown'
      teacherCounts[teacherName] = (teacherCounts[teacherName] || 0) + 1
    }
  })
  
  return Object.entries(teacherCounts).map(([teacher, count]) => ({
    label: teacher.split(' ').pop() || teacher,
    value: count,
    trend: (count > 1 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
  }))
})

const assignmentsByClassChart = computed(() => {
  const classCounts: Record<string, number> = {}
  classesStore.classes.forEach(classItem => {
    if (classItem.teacherId) {
      classCounts[classItem.code] = (classCounts[classItem.code] || 0) + 1
    }
  })
  
  return Object.entries(classCounts).map(([classCode, count]) => ({
    label: classCode,
    value: count,
    trend: (count > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
  }))
})
</script>
