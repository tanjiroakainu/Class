<template>
  <div>
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold">Teachers Management</h1>
      <button @click="showModal = true" class="btn-primary w-full sm:w-auto">Add New Teacher</button>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Chart
        title="Teachers by Department"
        subtitle="Distribution of teachers across departments"
        :data="teachersByDepartmentChart"
        :height="250"
      />
      <Chart
        title="Teachers Status Trend"
        subtitle="Active vs Inactive teachers"
        :data="teachersStatusChart"
        :height="250"
      />
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="teacher in teachers" :key="teacher.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ teacher.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ teacher.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ teacher.department || 'N/A' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button @click="editTeacher(teacher)" class="text-primary-700 hover:text-primary-900 mr-4">Edit</button>
                <button @click="deleteTeacher(teacher.id)" class="text-red-600 hover:text-red-900">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Modal for Add/Edit Teacher -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 class="text-2xl font-bold mb-4">{{ editingTeacher ? 'Edit' : 'Add' }} Teacher</h2>
        <form @submit.prevent="saveTeacher" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input v-model="formData.name" type="text" class="input-field" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input v-model="formData.email" type="email" class="input-field" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <input v-model="formData.department" type="text" class="input-field" />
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
import type { Teacher } from '@/types'

const showModal = ref(false)
const editingTeacher = ref<Teacher | null>(null)

const formData = ref({
  name: '',
  email: '',
  department: ''
})

const teachers = ref<Teacher[]>([
  { id: '1', name: 'Dr. Smith', email: 'smith@university.edu', department: 'Computer Science', status: 'active' },
  { id: '2', name: 'Prof. Johnson', email: 'johnson@university.edu', department: 'Mathematics', status: 'active' },
  { id: '3', name: 'Dr. Williams', email: 'williams@university.edu', department: 'Physics', status: 'active' }
])

const teachersByDepartmentChart = computed(() => {
  const departmentCounts: Record<string, number> = {}
  teachers.value.forEach(teacher => {
    const dept = teacher.department || 'No Department'
    departmentCounts[dept] = (departmentCounts[dept] || 0) + 1
  })
  
  return Object.entries(departmentCounts).map(([dept, count]) => ({
    label: dept.length > 10 ? dept.substring(0, 10) + '...' : dept,
    value: count,
    trend: (count > 1 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
  }))
})

const teachersStatusChart = computed(() => {
  const active = teachers.value.filter(t => t.status === 'active' || !t.status).length
  const inactive = teachers.value.filter(t => t.status === 'inactive').length
  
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

const editTeacher = (teacher: Teacher) => {
  editingTeacher.value = teacher
  formData.value = {
    name: teacher.name,
    email: teacher.email,
    department: teacher.department || ''
  }
  showModal.value = true
}

const deleteTeacher = (id: string) => {
  if (confirm('Are you sure you want to delete this teacher?')) {
    teachers.value = teachers.value.filter(t => t.id !== id)
  }
}

const saveTeacher = () => {
  if (editingTeacher.value) {
    const index = teachers.value.findIndex(t => t.id === editingTeacher.value!.id)
    if (index !== -1) {
      teachers.value[index] = {
        ...teachers.value[index],
        ...formData.value
      }
    }
  } else {
    teachers.value.push({
      id: Date.now().toString(),
      ...formData.value
    })
  }
  closeModal()
}

const closeModal = () => {
  showModal.value = false
  editingTeacher.value = null
  formData.value = {
    name: '',
    email: '',
    department: ''
  }
}
</script>
