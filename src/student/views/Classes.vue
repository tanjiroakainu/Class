<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Available Classes</h1>
    
    <div class="mb-6">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search classes..."
        class="input-field max-w-md"
      />
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="classItem in filteredClasses" :key="classItem.id" class="card hover:shadow-lg transition-shadow">
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <h3 class="text-xl font-bold text-primary-700">{{ classItem.code }}</h3>
            <p class="text-gray-700 font-medium">{{ classItem.name }}</p>
          </div>
        </div>
        
        <div class="space-y-2 mb-4">
          <div v-if="classItem.teacherName" class="flex items-center text-sm text-gray-700 bg-primary-50 px-3 py-2 rounded-lg">
            <span class="mr-2 text-lg">👨‍🏫</span>
            <div>
              <span class="font-semibold text-primary-800">Teacher:</span>
              <span class="ml-1 font-medium">{{ classItem.teacherName }}</span>
            </div>
          </div>
          <div v-else class="flex items-center text-sm text-gray-400 bg-gray-50 px-3 py-2 rounded-lg">
            <span class="mr-2">👨‍🏫</span>
            <span class="italic">No teacher assigned</span>
          </div>
          <div class="flex items-center text-sm text-gray-600">
            <span class="mr-2">👨‍🎓</span>
            <span>{{ classItem.assignedStudents?.length || 0 }} / {{ classItem.maxStudents || '∞' }} assigned</span>
          </div>
          <div v-if="classItem.schedule.length > 0" class="text-sm text-gray-600">
            <span class="mr-2">📅</span>
            <span>{{ classItem.schedule.length }} schedule(s)</span>
          </div>
        </div>
        
        <div v-if="classItem.description" class="text-sm text-gray-600 mb-4">
          {{ classItem.description }}
        </div>
        
        <div class="flex gap-2">
          <button
            v-if="!isEnrolled(classItem.id)"
            @click="enrollInClass(classItem.id)"
            class="btn-primary flex-1 text-sm"
            :disabled="isClassFull(classItem)"
          >
            {{ isClassFull(classItem) ? 'Class Full' : 'Enroll' }}
          </button>
          <button
            v-else
            @click="dropClass(classItem.id)"
            class="btn-secondary flex-1 text-sm bg-red-100 text-red-700 hover:bg-red-200"
          >
            Drop Class
          </button>
        </div>
      </div>
    </div>
    
    <div v-if="filteredClasses.length === 0" class="card text-center py-12">
      <p class="text-gray-500 text-lg">No classes found</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Class } from '@/types'

const searchQuery = ref('')

const availableClasses = ref<Class[]>([
  {
    id: '1',
    name: 'Introduction to Computer Science',
    code: 'CS101',
    description: 'An introductory course covering fundamental concepts of computer science and programming.',
    teacherId: '1',
    teacherName: 'Dr. Smith',
    credits: 3,
    semester: 'Sem 1',
    schedule: [
      { id: '1', dayOfWeek: 1, startTime: '09:00', endTime: '10:30', room: 'Room 101' },
      { id: '2', dayOfWeek: 3, startTime: '09:00', endTime: '10:30', room: 'Room 101' }
    ],
    enrolledStudents: [],
    assignedStudents: ['1', '2', '3'],
    maxStudents: 30,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Advanced Mathematics',
    code: 'MATH301',
    description: 'Advanced topics in calculus, linear algebra, and differential equations.',
    teacherId: '2',
    teacherName: 'Prof. Johnson',
    credits: 4,
    semester: 'Sem 1',
    schedule: [
      { id: '3', dayOfWeek: 2, startTime: '11:00', endTime: '12:30', room: 'Room 205' },
      { id: '4', dayOfWeek: 4, startTime: '11:00', endTime: '12:30', room: 'Room 205' }
    ],
    enrolledStudents: [],
    assignedStudents: ['4', '5'],
    maxStudents: 25,
    createdAt: '2024-01-16'
  },
  {
    id: '3',
    name: 'Data Structures and Algorithms',
    code: 'CS201',
    description: 'Study of fundamental data structures and algorithms.',
    teacherId: '1',
    teacherName: 'Dr. Smith',
    credits: 3,
    semester: 'Sem 2',
    schedule: [
      { id: '5', dayOfWeek: 2, startTime: '14:00', endTime: '15:30', room: 'Room 202' }
    ],
    enrolledStudents: [],
    assignedStudents: [],
    maxStudents: 20,
    createdAt: '2024-01-17'
  },
  {
    id: '4',
    name: 'Database Systems',
    code: 'CS301',
    description: 'Introduction to database design, SQL, and database management systems.',
    teacherId: '1',
    teacherName: 'Dr. Smith',
    credits: 3,
    semester: 'Sem 1',
    schedule: [
      { id: '6', dayOfWeek: 1, startTime: '13:00', endTime: '14:30', room: 'Room 103' },
      { id: '7', dayOfWeek: 3, startTime: '13:00', endTime: '14:30', room: 'Room 103' }
    ],
    enrolledStudents: [],
    assignedStudents: [],
    maxStudents: 25,
    createdAt: '2024-01-18'
  },
  {
    id: '5',
    name: 'Linear Algebra',
    code: 'MATH201',
    description: 'Vector spaces, matrices, eigenvalues, and linear transformations.',
    teacherId: '2',
    teacherName: 'Prof. Johnson',
    credits: 3,
    semester: 'Sem 2',
    schedule: [
      { id: '8', dayOfWeek: 1, startTime: '10:00', endTime: '11:30', room: 'Room 206' },
      { id: '9', dayOfWeek: 3, startTime: '10:00', endTime: '11:30', room: 'Room 206' },
      { id: '10', dayOfWeek: 5, startTime: '10:00', endTime: '11:30', room: 'Room 206' }
    ],
    enrolledStudents: [],
    assignedStudents: [],
    maxStudents: 30,
    createdAt: '2024-01-19'
  },
  {
    id: '6',
    name: 'Physics Fundamentals',
    code: 'PHYS101',
    description: 'Basic principles of mechanics, thermodynamics, and electromagnetism.',
    teacherId: '3',
    teacherName: 'Dr. Williams',
    credits: 4,
    semester: 'Sem 1',
    schedule: [
      { id: '11', dayOfWeek: 2, startTime: '08:00', endTime: '09:30', room: 'Lab 301' },
      { id: '12', dayOfWeek: 4, startTime: '08:00', endTime: '09:30', room: 'Lab 301' }
    ],
    enrolledStudents: [],
    assignedStudents: [],
    maxStudents: 35,
    createdAt: '2024-01-20'
  },
  {
    id: '7',
    name: 'Web Development',
    code: 'CS401',
    description: 'Modern web development using HTML, CSS, JavaScript, and frameworks.',
    teacherId: '1',
    teacherName: 'Dr. Smith',
    credits: 3,
    semester: 'Sem 2',
    schedule: [
      { id: '13', dayOfWeek: 2, startTime: '15:00', endTime: '16:30', room: 'Lab 201' },
      { id: '14', dayOfWeek: 4, startTime: '15:00', endTime: '16:30', room: 'Lab 201' }
    ],
    enrolledStudents: [],
    assignedStudents: [],
    maxStudents: 20,
    createdAt: '2024-01-21'
  },
  {
    id: '8',
    name: 'Calculus II',
    code: 'MATH202',
    description: 'Advanced calculus topics including integration techniques and series.',
    teacherId: '2',
    teacherName: 'Prof. Johnson',
    credits: 4,
    semester: 'Sem 2',
    schedule: [
      { id: '15', dayOfWeek: 1, startTime: '14:00', endTime: '15:30', room: 'Room 207' },
      { id: '16', dayOfWeek: 3, startTime: '14:00', endTime: '15:30', room: 'Room 207' }
    ],
    enrolledStudents: [],
    assignedStudents: [],
    maxStudents: 28,
    createdAt: '2024-01-22'
  }
])

const enrolledClassIds = ref<string[]>(['1', '2'])

const filteredClasses = computed(() => {
  if (!searchQuery.value) return availableClasses.value
  
  const query = searchQuery.value.toLowerCase()
  return availableClasses.value.filter(classItem =>
    classItem.name.toLowerCase().includes(query) ||
    classItem.code.toLowerCase().includes(query) ||
    classItem.teacherName.toLowerCase().includes(query)
  )
})

const isEnrolled = (classId: string) => {
  return enrolledClassIds.value.includes(classId)
}

const isClassFull = (classItem: Class) => {
  if (!classItem.maxStudents) return false
  return (classItem.assignedStudents?.length || 0) >= classItem.maxStudents
}

const enrollInClass = (classId: string) => {
  if (!isEnrolled(classId) && !isClassFull(availableClasses.value.find(c => c.id === classId)!)) {
    enrolledClassIds.value.push(classId)
    const classItem = availableClasses.value.find(c => c.id === classId)
    if (classItem) {
      if (!classItem.assignedStudents) {
        classItem.assignedStudents = []
      }
      classItem.assignedStudents.push('current-student-id')
    }
    alert('Successfully enrolled in class!')
  }
}

const dropClass = (classId: string) => {
  if (confirm('Are you sure you want to drop this class?')) {
    enrolledClassIds.value = enrolledClassIds.value.filter(id => id !== classId)
    const classItem = availableClasses.value.find(c => c.id === classId)
    if (classItem && classItem.assignedStudents) {
      classItem.assignedStudents = classItem.assignedStudents.filter(id => id !== 'current-student-id')
    }
    alert('Successfully dropped the class!')
  }
}
</script>
