import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/Register.vue')
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      {
        path: '',
        name: 'admin-dashboard',
        component: () => import('@/admin/views/Dashboard.vue')
      },
      {
        path: 'classes',
        name: 'admin-classes',
        component: () => import('@/admin/views/Classes.vue')
      },
      {
        path: 'teachers',
        name: 'admin-teachers',
        component: () => import('@/admin/views/Teachers.vue')
      },
      {
        path: 'students',
        name: 'admin-students',
        component: () => import('@/admin/views/Students.vue')
      },
      {
        path: 'schedules',
        name: 'admin-schedules',
        component: () => import('@/admin/views/Schedules.vue')
      },
      {
        path: 'users',
        name: 'admin-users',
        component: () => import('@/admin/views/UserManagement.vue')
      },
      {
        path: 'assignments',
        name: 'admin-assignments',
        component: () => import('@/admin/views/StudentAssignments.vue')
      },
      {
        path: 'teacher-assignments',
        name: 'admin-teacher-assignments',
        component: () => import('@/admin/views/TeacherAssignments.vue')
      }
    ]
  },
  {
    path: '/teacher',
    component: () => import('@/layouts/TeacherLayout.vue'),
    meta: { requiresAuth: true, role: 'teacher' },
    children: [
      {
        path: '',
        name: 'teacher-dashboard',
        component: () => import('@/teacher/views/Dashboard.vue')
      },
      {
        path: 'classes',
        name: 'teacher-classes',
        component: () => import('@/teacher/views/Classes.vue')
      },
      {
        path: 'schedule',
        name: 'teacher-schedule',
        component: () => import('@/teacher/views/Schedule.vue')
      },
      {
        path: 'students',
        name: 'teacher-students',
        component: () => import('@/teacher/views/Students.vue')
      }
    ]
  },
  {
    path: '/student',
    component: () => import('@/layouts/StudentLayout.vue'),
    meta: { requiresAuth: true, role: 'student' },
    children: [
      {
        path: '',
        name: 'student-dashboard',
        component: () => import('@/student/views/Dashboard.vue')
      },
      {
        path: 'classes',
        name: 'student-classes',
        component: () => import('@/student/views/Classes.vue')
      },
      {
        path: 'schedule',
        name: 'student-schedule',
        component: () => import('@/student/views/Schedule.vue')
      },
      {
        path: 'enrollments',
        name: 'student-enrollments',
        component: () => import('@/student/views/Enrollments.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard for authentication
router.beforeEach((to, _from, next) => {
  const isAuthenticated = localStorage.getItem('user')
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
  } else {
    next()
  }
})

export default router
