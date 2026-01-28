<template>
  <div>
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold">Students Management</h1>
      <button @click="showModal = true" class="btn-primary w-full sm:w-auto">Add New Student</button>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Chart
        title="Students by Year"
        subtitle="Distribution of students across years"
        :data="studentsByYearChart"
        :height="250"
      />
      <Chart
        title="Students Status Trend"
        subtitle="Active vs Inactive students"
        :data="studentsStatusChart"
        :height="250"
      />
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="student in students" :key="student.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ student.studentId }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ student.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ student.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ student.year || 'N/A' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button @click="editStudent(student)" class="text-primary-700 hover:text-primary-900 mr-4">Edit</button>
                <button @click="deleteStudent(student.id)" class="text-red-600 hover:text-red-900">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Modal for Add/Edit Student -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 class="text-2xl font-bold mb-4">{{ editingStudent ? 'Edit' : 'Add' }} Student</h2>
        <form @submit.prevent="saveStudent" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Student ID</label>
            <input v-model="formData.studentId" type="text" class="input-field" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input v-model="formData.name" type="text" class="input-field" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input v-model="formData.email" type="email" class="input-field" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Year</label>
            <input v-model.number="formData.year" type="number" min="1" max="4" class="input-field" />
          </div>
          <div class="flex gap-3">
            <button type="submit" class="btn-primary flex-1">Save</button>
            <button type="button" @click="closeModal" class="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Chart from '@/components/Chart.vue'
import type { Student } from '@/types'

const showModal = ref(false)
const editingStudent = ref<Student | null>(null)

const formData = ref({
  studentId: '',
  name: '',
  email: '',
  year: undefined as number | undefined
})

const students = ref<Student[]>([
  { id: '1', name: 'John Doe', email: 'john@student.edu', studentId: 'STU001', year: 1, status: 'active' },
  { id: '2', name: 'Jane Smith', email: 'jane@student.edu', studentId: 'STU002', year: 2, status: 'active' },
  { id: '3', name: 'Bob Johnson', email: 'bob@student.edu', studentId: 'STU003', year: 2, status: 'active' },
  { id: '4', name: 'Alice Williams', email: 'alice@student.edu', studentId: 'STU004', year: 3, status: 'active' },
  { id: '5', name: 'Charlie Brown', email: 'charlie@student.edu', studentId: 'STU005', year: 3, status: 'active' }
])

const studentsByYearChart = computed(() => {
  const yearCounts: Record<number, number> = {}
  students.value.forEach(student => {
    const year = student.year || 0
    yearCounts[year] = (yearCounts[year] || 0) + 1
  })
  
  return Object.entries(yearCounts)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([year, count]) => ({
      label: year === '0' ? 'N/A' : `Year ${year}`,
      value: count,
      trend: (count > 1 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    }))
})

const studentsStatusChart = computed(() => {
  const active = students.value.filter(s => s.status === 'active' || !s.status).length
  const inactive = students.value.filter(s => s.status === 'inactive').length
  
  return [
    {
      label: 'Active',
      value: active,
      trend: (active > inactive ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Inactive',
      value: inactive,
      trend: (inactive > 0 ? 'down' : 'neutral') as 'up' | 'down' | 'neutral'
    }
  ]
})

const editStudent = (student: Student) => {
  editingStudent.value = student
  formData.value = {
    studentId: student.studentId,
    name: student.name,
    email: student.email,
    year: student.year
  }
  showModal.value = true
}

const deleteStudent = (id: string) => {
  if (confirm('Are you sure you want to delete this student?')) {
    students.value = students.value.filter(s => s.id !== id)
  }
}

const saveStudent = () => {
  if (editingStudent.value) {
    const index = students.value.findIndex(s => s.id === editingStudent.value!.id)
    if (index !== -1) {
      students.value[index] = {
        ...students.value[index],
        ...formData.value
      }
    }
  } else {
    students.value.push({
      id: Date.now().toString(),
      ...formData.value
    })
  }
  closeModal()
}

const closeModal = () => {
  showModal.value = false
  editingStudent.value = null
  formData.value = {
    studentId: '',
    name: '',
    email: '',
    year: undefined
  }
}
</script>
