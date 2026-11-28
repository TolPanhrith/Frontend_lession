export const classes = [
  { id: 'CLS-7A', grade: 'Grade 7', section: 'A', teacher: 'Maya Chen', studentCount: 28 },
  { id: 'CLS-8B', grade: 'Grade 8', section: 'B', teacher: 'Noah Patel', studentCount: 24 },
  { id: 'CLS-9A', grade: 'Grade 9', section: 'A', teacher: 'Sokha Lim', studentCount: 31 },
  { id: 'CLS-10C', grade: 'Grade 10', section: 'C', teacher: 'Lina Torres', studentCount: 22 },
]

export const students = [
  {
    id: 'STU-1001',
    name: 'Ava Johnson',
    dob: '2011-04-12',
    gender: 'Female',
    classId: 'CLS-7A',
    guardian: 'Mia Johnson',
    phone: '+855 12 345 901',
    address: 'Riverside District',
    enrollmentDate: '2023-09-01',
    status: 'Active',
  },
  {
    id: 'STU-1002',
    name: 'Dara Sok',
    dob: '2010-08-22',
    gender: 'Male',
    classId: 'CLS-8B',
    guardian: 'Sophea Sok',
    phone: '+855 15 782 110',
    address: 'Toul Kork',
    enrollmentDate: '2022-09-01',
    status: 'Active',
  },
  {
    id: 'STU-1003',
    name: 'Leo Martin',
    dob: '2009-01-18',
    gender: 'Male',
    classId: 'CLS-9A',
    guardian: 'Elise Martin',
    phone: '+855 93 224 650',
    address: 'BKK 1',
    enrollmentDate: '2021-09-01',
    status: 'Active',
  },
  {
    id: 'STU-1004',
    name: 'Nita Phan',
    dob: '2008-11-05',
    gender: 'Female',
    classId: 'CLS-10C',
    guardian: 'Rotha Phan',
    phone: '+855 10 448 332',
    address: 'Sen Sok',
    enrollmentDate: '2020-09-01',
    status: 'Inactive',
  },
  {
    id: 'STU-1005',
    name: 'Sam Kim',
    dob: '2011-02-14',
    gender: 'Male',
    classId: 'CLS-7A',
    guardian: 'Hana Kim',
    phone: '+855 88 211 705',
    address: 'Daun Penh',
    enrollmentDate: '2023-09-01',
    status: 'Active',
  },
]

export const teachers = [
  { id: 'TCH-201', name: 'Maya Chen', subjects: ['Mathematics'], classes: ['CLS-7A'], status: 'Active' },
  { id: 'TCH-202', name: 'Noah Patel', subjects: ['Science'], classes: ['CLS-8B'], status: 'Active' },
  { id: 'TCH-203', name: 'Sokha Lim', subjects: ['English'], classes: ['CLS-9A'], status: 'Active' },
  { id: 'TCH-204', name: 'Lina Torres', subjects: ['History'], classes: ['CLS-10C'], status: 'On leave' },
]

export const subjects = [
  { id: 'SUB-01', name: 'Mathematics', classId: 'CLS-7A', teacher: 'Maya Chen' },
  { id: 'SUB-02', name: 'Science', classId: 'CLS-8B', teacher: 'Noah Patel' },
  { id: 'SUB-03', name: 'English', classId: 'CLS-9A', teacher: 'Sokha Lim' },
  { id: 'SUB-04', name: 'History', classId: 'CLS-10C', teacher: 'Lina Torres' },
]

export const announcements = [
  { id: 1, title: 'Parent conference week', audience: 'Parents', pinned: true, body: 'Meetings begin Monday.' },
  { id: 2, title: 'Science fair registration', audience: 'Students', pinned: true, body: 'Submit teams by Friday.' },
  { id: 3, title: 'Teacher planning day', audience: 'Teachers', pinned: false, body: 'No afternoon classes.' },
]

export const timetable = [
  { day: 'Mon', time: '08:00', classId: 'CLS-7A', teacher: 'Maya Chen', subject: 'Mathematics' },
  { day: 'Mon', time: '09:00', classId: 'CLS-8B', teacher: 'Noah Patel', subject: 'Science' },
  { day: 'Tue', time: '10:00', classId: 'CLS-9A', teacher: 'Sokha Lim', subject: 'English' },
  { day: 'Wed', time: '11:00', classId: 'CLS-10C', teacher: 'Lina Torres', subject: 'History' },
  { day: 'Thu', time: '13:00', classId: 'CLS-7A', teacher: 'Noah Patel', subject: 'Science' },
  { day: 'Fri', time: '14:00', classId: 'CLS-9A', teacher: 'Maya Chen', subject: 'Mathematics' },
]

export const grades = [
  { studentId: 'STU-1001', subject: 'Mathematics', exam: 'Midterm', score: 91, comment: 'Careful work.' },
  { studentId: 'STU-1002', subject: 'Science', exam: 'Midterm', score: 84, comment: 'Strong lab notes.' },
  { studentId: 'STU-1003', subject: 'English', exam: 'Midterm', score: 78, comment: 'Keep reading.' },
  { studentId: 'STU-1005', subject: 'Mathematics', exam: 'Midterm', score: 88, comment: 'Good progress.' },
]

export const fees = [
  { id: 'FEE-01', name: 'Tuition', amount: 450 },
  { id: 'FEE-02', name: 'Library', amount: 35 },
  { id: 'FEE-03', name: 'Activities', amount: 60 },
]

export const payments = [
  { id: 'PAY-1001', studentId: 'STU-1001', amount: 450, status: 'Paid' },
  { id: 'PAY-1002', studentId: 'STU-1002', amount: 450, status: 'Pending' },
  { id: 'PAY-1003', studentId: 'STU-1003', amount: 450, status: 'Overdue' },
]

export const books = [
  { id: 'BK-01', title: 'The Number Garden', author: 'E. Rao', isbn: '978-1002003001', copies: 6, available: 4 },
  { id: 'BK-02', title: 'World Atlas for Schools', author: 'M. Grant', isbn: '978-1002003002', copies: 3, available: 2 },
  { id: 'BK-03', title: 'Introduction to Biology', author: 'P. Lin', isbn: '978-1002003003', copies: 8, available: 5 },
]

export const events = [
  { id: 1, date: '2026-06-18', title: 'Grade 9 English exam', type: 'exam' },
  { id: 2, date: '2026-06-24', title: 'Founders Day', type: 'holiday' },
  { id: 3, date: '2026-06-27', title: 'Robotics club demo', type: 'activity' },
]

export const attendance = [
  { studentId: 'STU-1001', classId: 'CLS-7A', date: '2026-06-15', status: 'Present' },
  { studentId: 'STU-1005', classId: 'CLS-7A', date: '2026-06-15', status: 'Late' },
  { studentId: 'STU-1002', classId: 'CLS-8B', date: '2026-06-15', status: 'Absent' },
]
