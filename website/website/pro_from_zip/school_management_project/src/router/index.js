import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import { useAuthStore } from '@/stores/auth'

const pages = {
  Dashboard: () => import('@/pages/dashboard/DashboardPage.vue'),
  StudentsList: () => import('@/pages/students/StudentsListPage.vue'),
  StudentDetail: () => import('@/pages/students/StudentDetailPage.vue'),
  StudentForm: () => import('@/pages/students/StudentFormPage.vue'),
  TeachersList: () => import('@/pages/teachers/TeachersListPage.vue'),
  TeacherDetail: () => import('@/pages/teachers/TeacherDetailPage.vue'),
  TeacherForm: () => import('@/pages/teachers/TeacherFormPage.vue'),
  ClassesList: () => import('@/pages/classes/ClassesListPage.vue'),
  ClassDetail: () => import('@/pages/classes/ClassDetailPage.vue'),
  Subjects: () => import('@/pages/subjects/SubjectsPage.vue'),
  Timetable: () => import('@/pages/timetable/TimetablePage.vue'),
  AttendanceMark: () => import('@/pages/attendance/AttendanceMarkPage.vue'),
  AttendanceReport: () => import('@/pages/attendance/AttendanceReportPage.vue'),
  Grades: () => import('@/pages/grades/GradesPage.vue'),
  ReportCard: () => import('@/pages/grades/ReportCardPage.vue'),
  Announcements: () => import('@/pages/announcements/AnnouncementsPage.vue'),
  FeeStructure: () => import('@/pages/fees/FeeStructurePage.vue'),
  FeePayments: () => import('@/pages/fees/FeePaymentsPage.vue'),
  Library: () => import('@/pages/library/LibraryPage.vue'),
  EventsCalendar: () => import('@/pages/events/EventsCalendarPage.vue'),
  Reports: () => import('@/pages/reports/ReportsPage.vue'),
  Settings: () => import('@/pages/settings/SettingsPage.vue'),
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', name: 'login', component: LoginPage, meta: { guest: true, title: 'Login' } },
    {
      path: '/',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', redirect: '/dashboard' },
        { path: 'dashboard', name: 'dashboard', component: pages.Dashboard, meta: { title: 'Dashboard' } },
        { path: 'students', name: 'students', component: pages.StudentsList, meta: { title: 'Students', roles: ['admin', 'teacher'] } },
        { path: 'students/new', name: 'student-new', component: pages.StudentForm, meta: { title: 'Add Student', roles: ['admin'] } },
        { path: 'students/:id', name: 'student-detail', component: pages.StudentDetail, meta: { title: 'Student Profile' } },
        { path: 'students/:id/edit', name: 'student-edit', component: pages.StudentForm, meta: { title: 'Edit Student', roles: ['admin'] } },
        { path: 'teachers', name: 'teachers', component: pages.TeachersList, meta: { title: 'Teachers', roles: ['admin'] } },
        { path: 'teachers/new', name: 'teacher-new', component: pages.TeacherForm, meta: { title: 'Add Teacher', roles: ['admin'] } },
        { path: 'teachers/:id', name: 'teacher-detail', component: pages.TeacherDetail, meta: { title: 'Teacher Profile' } },
        { path: 'teachers/:id/edit', name: 'teacher-edit', component: pages.TeacherForm, meta: { title: 'Edit Teacher', roles: ['admin'] } },
        { path: 'classes', name: 'classes', component: pages.ClassesList, meta: { title: 'Classes' } },
        { path: 'classes/:id', name: 'class-detail', component: pages.ClassDetail, meta: { title: 'Class Detail' } },
        { path: 'subjects', name: 'subjects', component: pages.Subjects, meta: { title: 'Subjects' } },
        { path: 'timetable', name: 'timetable', component: pages.Timetable, meta: { title: 'Timetable' } },
        { path: 'attendance/mark', name: 'attendance-mark', component: pages.AttendanceMark, meta: { title: 'Mark Attendance', roles: ['admin', 'teacher'] } },
        { path: 'attendance/report', name: 'attendance-report', component: pages.AttendanceReport, meta: { title: 'Attendance Report' } },
        { path: 'grades', name: 'grades', component: pages.Grades, meta: { title: 'Grades', roles: ['admin', 'teacher'] } },
        { path: 'grades/report-card', name: 'report-card', component: pages.ReportCard, meta: { title: 'Report Card' } },
        { path: 'announcements', name: 'announcements', component: pages.Announcements, meta: { title: 'Announcements' } },
        { path: 'fees/structure', name: 'fee-structure', component: pages.FeeStructure, meta: { title: 'Fee Structure', roles: ['admin'] } },
        { path: 'fees/payments', name: 'fee-payments', component: pages.FeePayments, meta: { title: 'Fee Payments' } },
        { path: 'library', name: 'library', component: pages.Library, meta: { title: 'Library' } },
        { path: 'events', name: 'events', component: pages.EventsCalendar, meta: { title: 'Events Calendar' } },
        { path: 'reports', name: 'reports', component: pages.Reports, meta: { title: 'Reports' } },
        { path: 'settings', name: 'settings', component: pages.Settings, meta: { title: 'Settings' } },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) return { name: 'login' }
  if (to.meta.guest && auth.isAuthenticated) return { name: 'dashboard' }
  if (to.meta.roles && !to.meta.roles.includes(auth.role)) return { name: 'dashboard' }
  return true
})

export default router
