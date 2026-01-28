<template>
  <div>
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold">Classes Management</h1>
      <button @click="showModal = true" class="btn-primary w-full sm:w-auto">Create New Class</button>
    </div>
    
    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Chart
        title="Classes by Teacher"
        subtitle="Distribution of classes across teachers"
        :data="classesByTeacherChart"
        :height="250"
      />
      <Chart
        title="Classes by Semester"
        subtitle="Class distribution by semester"
        :data="classesBySemesterChart"
        :height="250"
      />
    </div>
    
    <div class="card mb-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <input v-model="searchQuery" type="text" placeholder="Search classes..." class="input-field" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Teacher</label>
          <select v-model="filterTeacher" class="input-field">
            <option value="">All Teachers</option>
            <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.id">
              {{ teacher.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Semester</label>
          <select v-model="filterSemester" class="input-field">
            <option value="">All Semesters</option>
            <option value="Sem 1">Sem 1</option>
            <option value="Sem 2">Sem 2</option>
          </select>
        </div>
        <div class="flex items-end">
          <button @click="clearFilters" class="btn-secondary w-full">Clear Filters</button>
        </div>
      </div>
    </div>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Name</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Teacher</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Schedule</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Students</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Semester</th>
              <th class="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="classItem in filteredClasses" :key="classItem.id" class="hover:bg-gray-50">
              <td class="px-3 sm:px-6 py-4 text-sm font-medium text-gray-900">
                <div class="font-semibold">{{ classItem.code }}</div>
                <div class="text-xs text-gray-500 sm:hidden mt-1">{{ classItem.name }}</div>
                <div class="text-xs text-gray-500 sm:hidden mt-1">👨‍🏫 {{ classItem.teacherName }}</div>
              </td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">{{ classItem.name }}</td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{{ classItem.teacherName }}</td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
                <div v-if="classItem.schedule.length > 0" class="space-y-1">
                  <div v-for="schedule in classItem.schedule" :key="schedule.id" class="text-xs">
                    {{ getDayName(schedule.dayOfWeek) }}: {{ schedule.startTime }}-{{ schedule.endTime }}
                    <span v-if="schedule.room" class="text-gray-400">({{ schedule.room }})</span>
                  </div>
                </div>
                <span v-else class="text-gray-400">No schedule</span>
              </td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden md:table-cell">
                {{ classItem.assignedStudents.length }} / {{ classItem.maxStudents || '∞' }}
              </td>
              <td class="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">{{ classItem.semester || 'N/A' }}</td>
              <td class="px-3 sm:px-6 py-4 text-sm font-medium">
                <div class="flex flex-col sm:flex-row gap-2">
                  <button @click="editClass(classItem)" class="text-primary-700 hover:text-primary-900 text-xs sm:text-sm">Edit</button>
                  <button @click="viewClass(classItem.id)" class="text-blue-600 hover:text-blue-900 text-xs sm:text-sm">View</button>
                  <button @click="deleteClass(classItem.id)" class="text-red-600 hover:text-red-900 text-xs sm:text-sm">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Modal for View Class Details -->
    <div v-if="showViewModal && viewingClass" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg p-4 sm:p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold">Class Details</h2>
          <button @click="closeViewModal" class="text-gray-500 hover:text-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div class="space-y-6">
          <!-- Basic Information -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Class Code</label>
              <p class="text-lg font-semibold text-gray-900">{{ viewingClass?.code }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Credits</label>
              <p class="text-lg text-gray-900">{{ viewingClass?.credits || 'N/A' }}</p>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
            <p class="text-lg font-semibold text-gray-900">{{ viewingClass?.name }}</p>
          </div>
          
          <div v-if="viewingClass?.description">
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <p class="text-gray-700">{{ viewingClass?.description }}</p>
          </div>
          
          <!-- Teacher Information -->
          <div class="bg-primary-50 p-4 rounded-lg">
            <label class="block text-sm font-medium text-gray-700 mb-2">Assigned Teacher</label>
            <p class="text-lg font-semibold text-primary-800">{{ viewingClass?.teacherName }}</p>
            <p class="text-sm text-gray-600">{{ teachers.find(t => t.id === viewingClass?.teacherId)?.email || '' }}</p>
          </div>
          
          <!-- Schedule Information -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">Class Schedule</label>
            <div v-if="viewingClass?.schedule && viewingClass.schedule.length > 0" class="space-y-2">
              <div v-for="schedule in viewingClass.schedule" :key="schedule.id" class="bg-gray-50 p-3 rounded-lg">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <span class="text-xs text-gray-600">Day</span>
                    <p class="font-medium">{{ getFullDayName(schedule.dayOfWeek) }}</p>
                  </div>
                  <div>
                    <span class="text-xs text-gray-600">Time</span>
                    <p class="font-medium">{{ schedule.startTime }} - {{ schedule.endTime }}</p>
                  </div>
                  <div>
                    <span class="text-xs text-gray-600">Room</span>
                    <p class="font-medium">{{ schedule.room || 'TBA' }}</p>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="text-gray-500 text-center py-4 bg-gray-50 rounded-lg">
              No schedule set for this class
            </div>
          </div>
          
          <!-- Students Information -->
          <div>
            <div class="flex justify-between items-center mb-3">
              <label class="block text-sm font-medium text-gray-700">Assigned Students</label>
              <span class="text-sm text-gray-600">
                {{ viewingClass?.assignedStudents?.length || 0 }} / {{ viewingClass?.maxStudents || '∞' }}
              </span>
            </div>
            <div v-if="viewingClass?.assignedStudents && viewingClass.assignedStudents.length > 0" class="bg-gray-50 p-3 rounded-lg">
              <p class="text-sm text-gray-600 mb-2">Student IDs assigned to this class:</p>
              <div class="flex flex-wrap gap-2">
                <span v-for="studentId in viewingClass.assignedStudents" :key="studentId" 
                      class="px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs">
                  {{ studentId }}
                </span>
              </div>
            </div>
            <div v-else class="text-gray-500 text-center py-4 bg-gray-50 rounded-lg">
              No students assigned yet. Go to Student Assignments to assign students.
            </div>
          </div>
          
          <!-- Additional Info -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Semester</label>
              <p class="text-gray-900">{{ viewingClass?.semester || 'Not Set' }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Created</label>
              <p class="text-gray-900">{{ viewingClass?.createdAt }}</p>
            </div>
          </div>
          
          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            <button v-if="viewingClass" @click="editClass(viewingClass); closeViewModal()" class="btn-primary flex-1">Edit Class</button>
            <RouterLink to="/admin/assignments" class="btn-secondary flex-1 text-center">Assign Students</RouterLink>
            <button @click="closeViewModal" class="btn-secondary flex-1">Close</button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Modal for Create/Edit Class -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <h2 class="text-2xl font-bold mb-4">{{ editingClass ? 'Edit' : 'Create' }} Class</h2>
        <form @submit.prevent="saveClass" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Class Code *</label>
              <input v-model="formData.code" type="text" class="input-field" required />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Credits</label>
              <input v-model.number="formData.credits" type="number" min="1" max="6" class="input-field" />
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Class Name *</label>
            <input v-model="formData.name" type="text" class="input-field" required />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea v-model="formData.description" rows="3" class="input-field"></textarea>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Teacher *</label>
              <select v-model="formData.teacherId" class="input-field" required>
                <option value="">Select Teacher</option>
                <option v-for="teacher in teachers" :key="teacher.id" :value="teacher.id">
                  {{ teacher.name }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Max Students</label>
              <input v-model.number="formData.maxStudents" type="number" min="1" class="input-field" />
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Semester</label>
            <select v-model="formData.semester" class="input-field">
              <option value="">Select Semester</option>
              <option value="Sem 1">Sem 1</option>
              <option value="Sem 2">Sem 2</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Class Schedule</label>
            <div class="space-y-3 border p-4 rounded-lg">
              <div v-for="(schedule, index) in formData.schedule" :key="index" class="grid grid-cols-5 gap-2 items-end">
                <div>
                  <label class="block text-xs text-gray-600 mb-1">Day</label>
                  <select v-model="schedule.dayOfWeek" class="input-field text-sm" required>
                    <option value="0">Sunday</option>
                    <option value="1">Monday</option>
                    <option value="2">Tuesday</option>
                    <option value="3">Wednesday</option>
                    <option value="4">Thursday</option>
                    <option value="5">Friday</option>
                    <option value="6">Saturday</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs text-gray-600 mb-1">Start Time</label>
                  <input v-model="schedule.startTime" type="time" class="input-field text-sm" required />
                </div>
                <div>
                  <label class="block text-xs text-gray-600 mb-1">End Time</label>
                  <input v-model="schedule.endTime" type="time" class="input-field text-sm" required />
                </div>
                <div>
                  <label class="block text-xs text-gray-600 mb-1">Room</label>
                  <input v-model="schedule.room" type="text" class="input-field text-sm" placeholder="Room 101" />
                </div>
                <div>
                  <button
                    type="button"
                    @click="removeSchedule(index)"
                    class="btn-secondary text-sm w-full bg-red-100 text-red-700 hover:bg-red-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <button
                type="button"
                @click="addSchedule"
                class="btn-secondary text-sm w-full"
              >
                + Add Schedule Slot
              </button>
            </div>
          </div>
          
          <div class="flex flex-col sm:flex-row gap-3">
            <button type="submit" class="btn-primary flex-1">Save Class</button>
            <button type="button" @click="closeModal" class="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import Chart from '@/components/Chart.vue'
import { useClassesStore } from '@/stores/classes'
import type { Class, ClassSchedule, Teacher } from '@/types'

const classesStore = useClassesStore()

const showModal = ref(false)
const editingClass = ref<Class | null>(null)
const searchQuery = ref('')
const filterTeacher = ref('')
const filterSemester = ref('')

const teachers = ref<Teacher[]>([
  { id: '1', name: 'Dr. Smith', email: 'smith@university.edu', department: 'Computer Science' },
  { id: '2', name: 'Prof. Johnson', email: 'johnson@university.edu', department: 'Mathematics' },
  { id: '3', name: 'Dr. Williams', email: 'williams@university.edu', department: 'Physics' }
])

const formData = ref({
  code: '',
  name: '',
  description: '',
  teacherId: '',
  teacherName: '',
  maxStudents: undefined as number | undefined,
  credits: undefined as number | undefined,
  semester: '',
  schedule: [] as Array<{ dayOfWeek: number; startTime: string; endTime: string; room: string }>
})

const filteredClasses = computed(() => {
  let filtered = classesStore.classes
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(query) ||
      c.code.toLowerCase().includes(query) ||
      c.teacherName.toLowerCase().includes(query)
    )
  }
  
  if (filterTeacher.value) {
    filtered = filtered.filter(c => c.teacherId === filterTeacher.value)
  }
  
  if (filterSemester.value) {
    filtered = filtered.filter(c => c.semester === filterSemester.value)
  }
  
  return filtered
})

const getDayName = (dayOfWeek: number) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return days[dayOfWeek] || 'Unknown'
}

const getFullDayName = (dayOfWeek: number) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[dayOfWeek] || 'Unknown'
}

const addSchedule = () => {
  formData.value.schedule.push({
    dayOfWeek: 1,
    startTime: '09:00',
    endTime: '10:30',
    room: ''
  })
}

const removeSchedule = (index: number) => {
  formData.value.schedule.splice(index, 1)
}

const editClass = (classItem: Class) => {
  editingClass.value = classItem
  formData.value = {
    code: classItem.code,
    name: classItem.name,
    description: classItem.description || '',
    teacherId: classItem.teacherId,
    teacherName: classItem.teacherName,
    maxStudents: classItem.maxStudents,
    credits: classItem.credits,
    semester: classItem.semester || '',
    schedule: classItem.schedule.map(s => ({
      dayOfWeek: s.dayOfWeek,
      startTime: s.startTime,
      endTime: s.endTime,
      room: s.room || ''
    }))
  }
  if (formData.value.schedule.length === 0) {
    addSchedule()
  }
  showModal.value = true
}

const viewingClass = ref<Class | null>(null)
const showViewModal = ref(false)

const viewClass = (id: string) => {
  const classItem = classesStore.classes.find(c => c.id === id)
  if (classItem) {
    viewingClass.value = classItem
    showViewModal.value = true
  }
}

const closeViewModal = () => {
  showViewModal.value = false
  viewingClass.value = null
}

const deleteClass = (id: string) => {
  if (confirm('Are you sure you want to delete this class?')) {
    classesStore.deleteClass(id)
  }
}

const saveClass = () => {
  const teacher = teachers.value.find(t => t.id === formData.value.teacherId)
  if (!teacher) return
  
  const scheduleData: ClassSchedule[] = formData.value.schedule.map((s, index) => ({
    id: `${Date.now()}-${index}`,
    dayOfWeek: s.dayOfWeek,
    startTime: s.startTime,
    endTime: s.endTime,
    room: s.room || undefined
  }))
  
  if (editingClass.value) {
    const updatedClass: Class = {
      ...editingClass.value,
      ...formData.value,
      teacherName: teacher.name,
      schedule: scheduleData
    }
    classesStore.updateClass(editingClass.value.id, updatedClass)
  } else {
    const newClass: Class = {
      id: Date.now().toString(),
      ...formData.value,
      teacherName: teacher.name,
      schedule: scheduleData,
      enrolledStudents: [],
      assignedStudents: [],
      createdAt: new Date().toISOString().split('T')[0]
    }
    classesStore.addClass(newClass)
  }
  closeModal()
}

const closeModal = () => {
  showModal.value = false
  editingClass.value = null
  formData.value = {
    code: '',
    name: '',
    description: '',
    teacherId: '',
    teacherName: '',
    maxStudents: undefined,
    credits: undefined,
    semester: '',
    schedule: []
  }
}

const clearFilters = () => {
  searchQuery.value = ''
  filterTeacher.value = ''
  filterSemester.value = ''
}

const classesByTeacherChart = computed(() => {
  const teacherCounts: Record<string, number> = {}
  classesStore.classes.forEach(classItem => {
    teacherCounts[classItem.teacherName] = (teacherCounts[classItem.teacherName] || 0) + 1
  })
  
  return Object.entries(teacherCounts).map(([teacher, count]) => ({
    label: teacher.split(' ').pop() || teacher,
    value: count,
    trend: (count > 1 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
  }))
})

const classesBySemesterChart = computed(() => {
  const semesterCounts: Record<string, number> = {}
  classesStore.classes.forEach(classItem => {
    const semester = classItem.semester || 'Not Set'
    semesterCounts[semester] = (semesterCounts[semester] || 0) + 1
  })
  
  return Object.entries(semesterCounts).map(([semester, count]) => ({
    label: semester,
    value: count,
    trend: (count > 1 ? 'up' : 'neutral') as 'up' | 'down' | 'neutral'
  }))
})
</script>
