import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Class } from '@/types'

export const useClassesStore = defineStore('classes', () => {
  const classes = ref<Class[]>([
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

  function addClass(classItem: Class) {
    classes.value.push(classItem)
    saveToLocalStorage()
  }

  function updateClass(classId: string, updatedClass: Class) {
    const index = classes.value.findIndex(c => c.id === classId)
    if (index !== -1) {
      classes.value[index] = updatedClass
      saveToLocalStorage()
    }
  }

  function deleteClass(classId: string) {
    classes.value = classes.value.filter(c => c.id !== classId)
    saveToLocalStorage()
  }

  function assignStudentToClass(classId: string, studentId: string) {
    const classItem = classes.value.find(c => c.id === classId)
    if (classItem && !classItem.assignedStudents.includes(studentId)) {
      classItem.assignedStudents.push(studentId)
      saveToLocalStorage()
    }
  }

  function removeStudentFromClass(classId: string, studentId: string) {
    const classItem = classes.value.find(c => c.id === classId)
    if (classItem) {
      classItem.assignedStudents = classItem.assignedStudents.filter(id => id !== studentId)
      saveToLocalStorage()
    }
  }

  function saveToLocalStorage() {
    localStorage.setItem('classes', JSON.stringify(classes.value))
  }

  function loadFromLocalStorage() {
    const stored = localStorage.getItem('classes')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) {
          classes.value = parsed
        }
      } catch (e) {
        console.error('Error loading classes from localStorage:', e)
      }
    }
  }

  // Initialize from localStorage on store creation
  loadFromLocalStorage()

  return {
    classes,
    addClass,
    updateClass,
    deleteClass,
    assignStudentToClass,
    removeStudentFromClass,
    saveToLocalStorage,
    loadFromLocalStorage
  }
})
