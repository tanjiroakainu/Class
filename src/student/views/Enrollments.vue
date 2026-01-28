<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">My Enrollments</h1>
    
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Code</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Name</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Enrolled Date</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="enrollment in enrollments" :key="enrollment.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {{ enrollment.classCode }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ enrollment.className }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span v-if="enrollment.teacherName" class="font-medium">{{ enrollment.teacherName }}</span>
                <span v-else class="text-gray-400 italic">No teacher assigned</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 py-1 text-xs font-semibold rounded-full"
                  :class="{
                    'bg-green-100 text-green-800': enrollment.status === 'active',
                    'bg-gray-100 text-gray-800': enrollment.status === 'completed',
                    'bg-red-100 text-red-800': enrollment.status === 'dropped'
                  }"
                >
                  {{ enrollment.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ enrollment.enrolledAt }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  v-if="enrollment.status === 'active'"
                  @click="dropEnrollment(enrollment.id)"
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
      
      <div v-if="enrollments.length === 0" class="text-center py-12 text-gray-500">
        No enrollments found
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Enrollment } from '@/types'

interface EnrollmentWithDetails extends Enrollment {
  classCode: string
  className: string
  teacherName: string
}

const enrollments = ref<EnrollmentWithDetails[]>([
  {
    id: '1',
    studentId: '1',
    classId: '1',
    enrolledAt: '2024-01-15',
    status: 'active',
    classCode: 'CS101',
    className: 'Introduction to Computer Science',
    teacherName: 'Dr. Smith'
  },
  {
    id: '2',
    studentId: '1',
    classId: '2',
    enrolledAt: '2024-01-16',
    status: 'active',
    classCode: 'MATH301',
    className: 'Advanced Mathematics',
    teacherName: 'Prof. Johnson'
  }
])

const dropEnrollment = (enrollmentId: string) => {
  if (confirm('Are you sure you want to drop this class?')) {
    const enrollment = enrollments.value.find(e => e.id === enrollmentId)
    if (enrollment) {
      enrollment.status = 'dropped'
    }
    alert('Successfully dropped the class!')
  }
}
</script>
