<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold">Student-Class Assignments</h1>
      <button @click="showAssignmentModal = true" class="btn-primary">Assign Student to Class</button>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Chart
        title="Assignments by Status"
        subtitle="Distribution of student assignments"
        :data="assignmentsByStatusChart"
        :height="250"
      />
      <Chart
        title="Assignments by Class"
        subtitle="Number of assignments per class"
        :data="assignmentsByClassChart"
        :height="250"
      />
    </div>
    
    <div class="card mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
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
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Student</label>
          <select v-model="filterStudent" class="input-field">
            <option value="">All Students</option>
            <option v-for="student in students" :key="student.id" :value="student.id">
              {{ student.name }} ({{ student.studentId }})
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
          <select v-model="filterStatus" class="input-field">
            <option value="">All Status</option>
            <option value="assigned">Assigned</option>
            <option value="active">Active</option>
            <option value="dropped">Dropped</option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Date</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="assignment in filteredAssignments" :key="assignment.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ assignment.studentName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ assignment.studentEmail }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ assignment.classCode }} - {{ assignment.className }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ assignment.teacherName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ assignment.assignedAt }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 py-1 text-xs font-semibold rounded-full"
                  :class="{
                    'bg-blue-100 text-blue-800': assignment.status === 'assigned',
                    'bg-green-100 text-green-800': assignment.status === 'active',
                    'bg-red-100 text-red-800': assignment.status === 'dropped'
                  }"
                >
                  {{ assignment.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  v-if="assignment.status !== 'dropped'"
                  @click="dropAssignment(assignment.id)"
                  class="text-red-600 hover:text-red-900"
                >
                  Drop
                </button>
                <span v-else class="text-gray-400">-</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div v-if="filteredAssignments.length === 0" class="text-center py-12 text-gray-500">
        No assignments found
      </div>
    </div>
    
    <!-- Modal for Assign Student to Class -->
    <div v-if="showAssignmentModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 class="text-2xl font-bold mb-4">Assign Student to Class</h2>
        <form @submit.prevent="assignStudent" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Select Student *</label>
            <select v-model="assignmentForm.studentId" class="input-field" required>
              <option value="">Select Student</option>
              <option v-for="student in availableStudents" :key="student.id" :value="student.id">
                {{ student.name }} ({{ student.studentId }})
              </option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Select Class *</label>
            <select v-model="assignmentForm.classId" class="input-field" required @change="updateClassInfo">
              <option value="">Select Class</option>
              <option v-for="classItem in availableClasses" :key="classItem.id" :value="classItem.id">
                {{ classItem.code }} - {{ classItem.name }} ({{ classItem.assignedStudents.length }}/{{ classItem.maxStudents || '∞' }})
              </option>
            </select>
          </div>
          <div v-if="selectedClassInfo" class="bg-gray-50 p-3 rounded-lg">
            <p class="text-sm text-gray-600"><strong>Teacher:</strong> {{ selectedClassInfo.teacherName }}</p>
            <p class="text-sm text-gray-600"><strong>Schedule:</strong> 
              <span v-for="(schedule, idx) in selectedClassInfo.schedule" :key="idx" class="mr-2">
                {{ getDayName(schedule.dayOfWeek) }} {{ schedule.startTime }}-{{ schedule.endTime }}
              </span>
            </p>
          </div>
          <div class="flex gap-3">
            <button type="submit" class="btn-primary flex-1">Assign</button>
            <button type="button" @click="closeAssignmentModal" class="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useClassesStore } from '@/stores/classes'
import Chart from '@/components/Chart.vue'
import type { StudentAssignment, Student } from '@/types'

const authStore = useAuthStore()
const classesStore = useClassesStore()
const showAssignmentModal = ref(false)
const filterClass = ref('')
const filterStudent = ref('')
const filterStatus = ref('')

const assignmentForm = ref({
  studentId: '',
  classId: ''
})

const students = ref<Student[]>([
  { id: '1', name: 'John Doe', email: 'john@student.edu', studentId: 'STU001', year: 2 },
  { id: '2', name: 'Jane Smith', email: 'jane@student.edu', studentId: 'STU002', year: 3 },
  { id: '3', name: 'Bob Johnson', email: 'bob@student.edu', studentId: 'STU003', year: 2 },
  { id: '4', name: 'Alice Williams', email: 'alice@student.edu', studentId: 'STU004', year: 3 },
  { id: '5', name: 'Charlie Brown', email: 'charlie@student.edu', studentId: 'STU005', year: 1 }
])

const assignments = ref<StudentAssignment[]>([
  {
    id: '1',
    studentId: '1',
    studentName: 'John Doe',
    studentEmail: 'john@student.edu',
    classId: '1',
    className: 'Introduction to Computer Science',
    classCode: 'CS101',
    teacherId: '1',
    teacherName: 'Dr. Smith',
    assignedAt: '2024-01-15',
    assignedBy: authStore.user?.id || 'admin',
    status: 'active'
  },
  {
    id: '2',
    studentId: '2',
    studentName: 'Jane Smith',
    studentEmail: 'jane@student.edu',
    classId: '1',
    className: 'Introduction to Computer Science',
    classCode: 'CS101',
    teacherId: '1',
    teacherName: 'Dr. Smith',
    assignedAt: '2024-01-15',
    assignedBy: authStore.user?.id || 'admin',
    status: 'active'
  },
  {
    id: '3',
    studentId: '3',
    studentName: 'Bob Johnson',
    studentEmail: 'bob@student.edu',
    classId: '2',
    className: 'Advanced Mathematics',
    classCode: 'MATH301',
    teacherId: '2',
    teacherName: 'Prof. Johnson',
    assignedAt: '2024-01-16',
    assignedBy: authStore.user?.id || 'admin',
    status: 'assigned'
  }
])

const filteredAssignments = computed(() => {
  let filtered = assignments.value
  
  if (filterClass.value) {
    filtered = filtered.filter(a => a.classId === filterClass.value)
  }
  
  if (filterStudent.value) {
    filtered = filtered.filter(a => a.studentId === filterStudent.value)
  }
  
  if (filterStatus.value) {
    filtered = filtered.filter(a => a.status === filterStatus.value)
  }
  
  return filtered
})

const availableStudents = computed(() => {
  return students.value.filter(s => s.status !== 'inactive')
})

const availableClasses = computed(() => {
  return classesStore.classes.filter(c => {
    if (!c.maxStudents) return true
    return c.assignedStudents.length < c.maxStudents
  })
})

const selectedClassInfo = computed(() => {
  if (!assignmentForm.value.classId) return null
  return classesStore.classes.find(c => c.id === assignmentForm.value.classId) || null
})

const getDayName = (dayOfWeek: number) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return days[dayOfWeek] || 'Unknown'
}

const updateClassInfo = () => {
  // This will trigger the computed property
}

const assignStudent = () => {
  const student = students.value.find(s => s.id === assignmentForm.value.studentId)
  const classItem = classesStore.classes.find(c => c.id === assignmentForm.value.classId)
  
  if (!student || !classItem) return
  
  // Check if already assigned
  const existingAssignment = assignments.value.find(
    a => a.studentId === assignmentForm.value.studentId && a.classId === assignmentForm.value.classId
  )
  
  if (existingAssignment && existingAssignment.status !== 'dropped') {
    alert('Student is already assigned to this class!')
    return
  }
  
  // Check if class is full
  if (classItem.maxStudents && classItem.assignedStudents.length >= classItem.maxStudents) {
    alert('Class is full!')
    return
  }
  
  // Create assignment
  const newAssignment: StudentAssignment = {
    id: Date.now().toString(),
    studentId: student.id,
    studentName: student.name,
    studentEmail: student.email,
    classId: classItem.id,
    className: classItem.name,
    classCode: classItem.code,
    teacherId: classItem.teacherId,
    teacherName: classItem.teacherName,
    assignedAt: new Date().toISOString().split('T')[0],
    assignedBy: authStore.user?.id || 'admin',
    status: 'assigned'
  }
  
  assignments.value.push(newAssignment)
  // Update the classes store
  classesStore.assignStudentToClass(classItem.id, student.id)
  
  if (!student.assignedClasses) {
    student.assignedClasses = []
  }
  student.assignedClasses.push(classItem.id)
  
  alert('Student assigned successfully!')
  closeAssignmentModal()
}

const dropAssignment = (assignmentId: string) => {
  if (confirm('Are you sure you want to drop this assignment?')) {
    const assignment = assignments.value.find(a => a.id === assignmentId)
    if (assignment) {
      assignment.status = 'dropped'
      // Update the classes store
      classesStore.removeStudentFromClass(assignment.classId, assignment.studentId)
      const student = students.value.find(s => s.id === assignment.studentId)
      if (student && student.assignedClasses) {
        student.assignedClasses = student.assignedClasses.filter(id => id !== assignment.classId)
      }
    }
  }
}

const closeAssignmentModal = () => {
  showAssignmentModal.value = false
  assignmentForm.value = {
    studentId: '',
    classId: ''
  }
}

const assignmentsByStatusChart = computed(() => {
  const statusCounts = {
    assigned: assignments.value.filter(a => a.status === 'assigned').length,
    active: assignments.value.filter(a => a.status === 'active').length,
    dropped: assignments.value.filter(a => a.status === 'dropped').length
  }
  
  return [
    {
      label: 'Assigned',
      value: statusCounts.assigned,
      trend: (statusCounts.assigned > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Active',
      value: statusCounts.active,
      trend: (statusCounts.active > 0 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Dropped',
      value: statusCounts.dropped,
      trend: (statusCounts.dropped > 0 ? 'down' : 'neutral') as 'up' | 'down' | 'neutral'
    }
  ]
})

const assignmentsByClassChart = computed(() => {
  const classCounts: Record<string, number> = {}
  assignments.value.forEach(assignment => {
    if (assignment.status !== 'dropped') {
      classCounts[assignment.classCode] = (classCounts[assignment.classCode] || 0) + 1
    }
  })
  
  return Object.entries(classCounts).map(([classCode, count]) => ({
    label: classCode,
    value: count,
    trend: (count > 1 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
  }))
})
</script>
