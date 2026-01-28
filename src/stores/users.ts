import { ref } from 'vue'
import type { User } from '@/types'

// Mock user database - In production, this would be an API call
export const usersDatabase = ref<User[]>([
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@gmail.com',
    username: 'admin',
    role: 'admin',
    password: 'admin123',
    status: 'active',
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'Dr. Smith',
    email: 'smith@university.edu',
    username: 'dsmith',
    role: 'teacher',
    password: 'teacher123',
    status: 'active',
    createdAt: '2024-01-02'
  },
  {
    id: '3',
    name: 'Prof. Johnson',
    email: 'johnson@university.edu',
    username: 'pjohnson',
    role: 'teacher',
    password: 'teacher123',
    status: 'active',
    createdAt: '2024-01-03'
  }
])

export function findUserByUsername(username: string): User | undefined {
  // Allow login with both username and email
  return usersDatabase.value.find(u => 
    (u.username === username || u.email === username) && 
    u.status !== 'inactive'
  )
}

export function findUserByEmail(email: string): User | undefined {
  return usersDatabase.value.find(u => u.email === email && u.status !== 'inactive')
}

export function addUser(user: User): void {
  usersDatabase.value.push(user)
}

export function userExists(username: string, email: string): boolean {
  return usersDatabase.value.some(u => u.username === username || u.email === email)
}
