export type UserRole = 'admin' | 'teacher' | 'student'

export interface User {
  id: string
  name: string
  email: string
  username: string
  role: UserRole
  password: string
  createdAt?: string
  status?: 'active' | 'inactive'
}

export interface Class {
  id: string
  name: string
  code: string
  description?: string
  teacherId: string
  teacherName: string
  schedule: ClassSchedule[]
  enrolledStudents: string[]
  assignedStudents: string[] // Students assigned by admin
  maxStudents?: number
  credits?: number
  semester?: string
  createdAt?: string
}

export interface ClassSchedule {
  id: string
  dayOfWeek: number // 0-6 (Sunday-Saturday)
  startTime: string // HH:mm format
  endTime: string // HH:mm format
  room?: string
}

export interface Enrollment {
  id: string
  studentId: string
  classId: string
  enrolledAt: string
  status: 'active' | 'dropped' | 'completed'
  assignedBy?: string // Admin ID who assigned
}

export interface StudentAssignment {
  id: string
  studentId: string
  studentName: string
  studentEmail: string
  classId: string
  className: string
  classCode: string
  teacherId: string
  teacherName: string
  assignedAt: string
  assignedBy: string // Admin ID
  status: 'assigned' | 'active' | 'dropped'
}

export interface Teacher {
  id: string
  name: string
  email: string
  department?: string
  status?: 'active' | 'inactive'
}

export interface Student {
  id: string
  name: string
  email: string
  studentId: string
  year?: number
  status?: 'active' | 'inactive'
  assignedClasses?: string[] // Class IDs assigned by admin
}
