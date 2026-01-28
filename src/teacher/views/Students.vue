<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold">Assigned Students</h1>
      <div class="flex gap-4">
        <select v-model="selectedClassId" class="input-field">
          <option value="">All Classes</option>
          <option v-for="classItem in myClasses" :key="classItem.id" :value="classItem.id">
            {{ classItem.code }} - {{ classItem.name }}
          </option>
        </select>
        <select v-model="filterStatus" class="input-field">
          <option value="">All Status</option>
          <option value="assigned">Assigned</option>
          <option value="active">Active</option>
        </select>
      </div>
    </div>
    
    <div class="mb-4 p-4 bg-blue-50 rounded-lg">
      <p class="text-sm text-blue-800">
        <strong>Note:</strong> These are students assigned to your classes by the admin. You can view their information and track their progress.
      </p>
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Date</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="assignment in filteredAssignments" :key="assignment.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {{ (getStudentById(assignment.studentId) as any)?.studentId || assignment.studentId || 'N/A' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ assignment.studentName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ assignment.studentEmail }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ assignment.classCode }} - {{ assignment.className }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ assignment.assignedAt }}</td>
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
      
      <div v-if="filteredAssignments.length === 0" class="text-center py-12 text-gray-500">
        No students assigned to your classes yet
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useClassesStore } from '@/stores/classes'
import { usersDatabase } from '@/stores/users'
import type { Class, StudentAssignment } from '@/types'

const authStore = useAuthStore()
const classesStore = useClassesStore()
const selectedClassId = ref('')
const filterStatus = ref('')

// Get classes assigned to current teacher by admin
const myClasses = computed<Class[]>(() => {
  const currentTeacherId = authStore.user?.id
  if (!currentTeacherId) return []
  
  // Filter classes where the teacher ID matches the current teacher
  return classesStore.classes.filter(classItem => 
    classItem.teacherId === currentTeacherId
  )
})

// Get assigned students from classes
const assignments = computed<StudentAssignment[]>(() => {
  const assignmentsList: StudentAssignment[] = []
  const currentTeacherId = authStore.user?.id
  if (!currentTeacherId) return []
  
  myClasses.value.forEach(classItem => {
    classItem.assignedStudents?.forEach(studentId => {
      const student = usersDatabase.value.find(u => u.id === studentId && u.role === 'student')
      if (student) {
        assignmentsList.push({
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
  
  return assignmentsList
})

const getStudentById = (studentId: string) => {
  return usersDatabase.value.find(u => u.id === studentId && u.role === 'student')
}

const filteredAssignments = computed(() => {
  let filtered = assignments.value
  
  if (selectedClassId.value) {
    filtered = filtered.filter(a => a.classId === selectedClassId.value)
  }
  
  if (filterStatus.value) {
    filtered = filtered.filter(a => a.status === filterStatus.value)
  }
  
  return filtered
})
</script>
