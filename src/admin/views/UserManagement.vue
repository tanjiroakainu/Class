<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold">User Management</h1>
      <button @click="showModal = true" class="btn-primary">Create Teacher Account</button>
    </div>
    
    <div class="mb-4 p-4 bg-blue-50 rounded-lg">
      <p class="text-sm text-blue-800">
        <strong>Note:</strong> Create teacher accounts here. Students can register themselves through the registration page.
        Admin accounts are created manually in the system.
      </p>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <Chart
        title="Users by Role"
        subtitle="Distribution of users across different roles"
        :data="usersByRoleChart"
        :height="250"
      />
      <Chart
        title="User Status Trend"
        subtitle="Active vs Inactive users"
        :data="userStatusChart"
        :height="250"
      />
    </div>
    
    <div class="mb-6 flex gap-4">
      <button
        @click="filterRole = ''"
        :class="filterRole === '' ? 'btn-primary' : 'btn-secondary'"
      >
        All Users
      </button>
      <button
        @click="filterRole = 'admin'"
        :class="filterRole === 'admin' ? 'btn-primary' : 'btn-secondary'"
      >
        Admins
      </button>
      <button
        @click="filterRole = 'teacher'"
        :class="filterRole === 'teacher' ? 'btn-primary' : 'btn-secondary'"
      >
        Teachers
      </button>
      <button
        @click="filterRole = 'student'"
        :class="filterRole === 'student' ? 'btn-primary' : 'btn-secondary'"
      >
        Students
      </button>
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in filteredUsers" :key="user.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ user.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ user.username }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ user.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-semibold rounded-full bg-primary-200 text-primary-800">
                  {{ user.role }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 py-1 text-xs font-semibold rounded-full"
                  :class="user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
                >
                  {{ user.status || 'active' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ user.createdAt || 'N/A' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button @click="editUser(user)" class="text-primary-700 hover:text-primary-900 mr-4">Edit</button>
                <button
                  @click="toggleUserStatus(user)"
                  :class="user.status === 'active' ? 'text-orange-600 hover:text-orange-900' : 'text-green-600 hover:text-green-900'"
                >
                  {{ user.status === 'active' ? 'Deactivate' : 'Activate' }}
                </button>
                <button @click="deleteUser(user.id)" class="text-red-600 hover:text-red-900 ml-4">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Modal for Add/Edit Teacher -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <h2 class="text-2xl font-bold mb-4">{{ editingUser ? 'Edit' : 'Create' }} Teacher Account</h2>
        <form @submit.prevent="saveUser" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
            <input v-model="formData.name" type="text" class="input-field" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input v-model="formData.email" type="email" class="input-field" required />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Username *</label>
            <input v-model="formData.username" type="text" class="input-field" required />
            <p class="text-xs text-gray-500 mt-1">This will be used for login</p>
          </div>
          <div v-if="!editingUser">
            <label class="block text-sm font-medium text-gray-700 mb-2">Password *</label>
            <input v-model="formData.password" type="password" class="input-field" required minlength="6" />
            <p class="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
          </div>
          <div v-if="editingUser">
            <label class="block text-sm font-medium text-gray-700 mb-2">New Password (leave blank to keep current)</label>
            <input v-model="formData.password" type="password" class="input-field" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select v-model="formData.status" class="input-field">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div v-if="errorMessage" class="text-red-600 text-sm">
            {{ errorMessage }}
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
import type { User, UserRole } from '@/types'
import { usersDatabase, addUser } from '@/stores/users'

const showModal = ref(false)
const editingUser = ref<User | null>(null)
const filterRole = ref<UserRole | ''>('')
const errorMessage = ref('')

const formData = ref({
  name: '',
  email: '',
  username: '',
  role: 'teacher' as UserRole,
  password: '',
  status: 'active' as 'active' | 'inactive'
})

const users = computed(() => usersDatabase.value)

const filteredUsers = computed(() => {
  if (!filterRole.value) return users.value
  return users.value.filter(u => u.role === filterRole.value)
})

const usersByRoleChart = computed(() => {
  const roleCounts = {
    admin: users.value.filter(u => u.role === 'admin').length,
    teacher: users.value.filter(u => u.role === 'teacher').length,
    student: users.value.filter(u => u.role === 'student').length
  }
  
  const previousCounts = {
    admin: 2,
    teacher: 5,
    student: 140
  }
  
  return [
    {
      label: 'Admins',
      value: roleCounts.admin,
      trend: (roleCounts.admin > previousCounts.admin ? 'up' : roleCounts.admin < previousCounts.admin ? 'down' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Teachers',
      value: roleCounts.teacher,
      trend: (roleCounts.teacher > previousCounts.teacher ? 'up' : roleCounts.teacher < previousCounts.teacher ? 'down' : 'neutral') as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Students',
      value: roleCounts.student,
      trend: (roleCounts.student > previousCounts.student ? 'up' : roleCounts.student < previousCounts.student ? 'down' : 'neutral') as 'up' | 'down' | 'neutral'
    }
  ]
})

const userStatusChart = computed(() => {
  const activeCount = users.value.filter(u => u.status === 'active' || !u.status).length
  const inactiveCount = users.value.filter(u => u.status === 'inactive').length
  
  return [
    {
      label: 'Active',
      value: activeCount,
      trend: 'up' as 'up' | 'down' | 'neutral'
    },
    {
      label: 'Inactive',
      value: inactiveCount,
      trend: 'down' as 'up' | 'down' | 'neutral'
    }
  ]
})

const editUser = (user: User) => {
  editingUser.value = user
  formData.value = {
    name: user.name,
    email: user.email,
    username: user.username,
    role: user.role,
    password: '',
    status: user.status || 'active'
  }
  showModal.value = true
}

const toggleUserStatus = (user: User) => {
  user.status = user.status === 'active' ? 'inactive' : 'active'
}

const deleteUser = (id: string) => {
  if (confirm('Are you sure you want to delete this user?')) {
    const index = usersDatabase.value.findIndex(u => u.id === id)
    if (index !== -1) {
      usersDatabase.value.splice(index, 1)
    }
  }
}

const saveUser = () => {
  errorMessage.value = ''
  
  // Validation
  if (!formData.value.username) {
    errorMessage.value = 'Username is required'
    return
  }
  
  if (!editingUser.value && !formData.value.password) {
    errorMessage.value = 'Password is required'
    return
  }
  
  if (formData.value.password && formData.value.password.length < 6) {
    errorMessage.value = 'Password must be at least 6 characters'
    return
  }
  
  // Check if username or email already exists (excluding current user if editing)
  const existingUser = users.value.find(u => 
    (u.username === formData.value.username || u.email === formData.value.email) &&
    (!editingUser.value || u.id !== editingUser.value.id)
  )
  
  if (existingUser) {
    errorMessage.value = 'Username or email already exists'
    return
  }
  
  if (editingUser.value) {
    const index = usersDatabase.value.findIndex(u => u.id === editingUser.value!.id)
    if (index !== -1) {
      usersDatabase.value[index] = {
        ...usersDatabase.value[index],
        ...formData.value,
        password: formData.value.password || usersDatabase.value[index].password
      }
    }
  } else {
    // Only allow creating teacher accounts
    const newUser: User = {
      id: Date.now().toString(),
      name: formData.value.name,
      email: formData.value.email,
      username: formData.value.username,
      role: 'teacher',
      password: formData.value.password,
      status: formData.value.status,
      createdAt: new Date().toISOString().split('T')[0]
    }
    addUser(newUser)
  }
  closeModal()
}

const closeModal = () => {
  showModal.value = false
  editingUser.value = null
  errorMessage.value = ''
  formData.value = {
    name: '',
    email: '',
    username: '',
    role: 'teacher',
    password: '',
    status: 'active'
  }
}
</script>
