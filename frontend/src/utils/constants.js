export const USER_ROLES = {
  SUPER_ADMIN: 'Super Admin',
  TEACHER: 'Teacher',
  ACCOUNTANT: 'Accountant',
  LIBRARIAN: 'Librarian'
};

export const STAFF_ROLES = {
  TEACHER: 'Teacher',
  ADMIN_STAFF: 'Admin Staff',
  SUPPORT_STAFF: 'Support Staff',
  MANAGEMENT: 'Management'
};

export const STUDENT_CLASSES = [
  'Pre-KG', 'LKG', 'UKG',
  'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5',
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
  'Class 11', 'Class 12'
];

export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me'
  },
  STUDENTS: '/students',
  STAFF: '/staff',
  SETTINGS: '/settings'
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50]
};
