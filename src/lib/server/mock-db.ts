// In-memory stand-in for the CRS API database, so the lab runs without the Express/Mongo API.
// Point API_URL at the real CRS API to use it instead; the response shapes are the same.
import type { Course } from '@/lib/api';

export const COURSES: Course[] = [
  { code: 'CSC101', title: 'Programming Fundamentals', department: 'CS', creditHours: 4, capacity: 50, enrolled: 50, instructor: 'Dr. Ayesha Khan' },
  { code: 'CSC211', title: 'Data Structures and Algorithms', department: 'CS', creditHours: 4, capacity: 45, enrolled: 41, instructor: 'Dr. Usman Ali' },
  { code: 'CSC336', title: 'Web Technologies', department: 'CS', creditHours: 3, capacity: 40, enrolled: 22, instructor: 'Ms. Sana Tariq' },
  { code: 'CSC337', title: 'Advanced Web Technologies', department: 'CS', creditHours: 3, capacity: 40, enrolled: 37, instructor: 'Dr. Bilal Ahmed' },
  { code: 'CSC341', title: 'Operating Systems', department: 'CS', creditHours: 3, capacity: 45, enrolled: 18, instructor: 'Dr. Hira Qureshi' },
  { code: 'CSC360', title: 'Computer Networks', department: 'CS', creditHours: 3, capacity: 40, enrolled: 40, instructor: 'Mr. Kamran Shah' },
  { code: 'SEN301', title: 'Software Design and Architecture', department: 'SE', creditHours: 3, capacity: 45, enrolled: 30, instructor: 'Dr. Nadia Iqbal' },
  { code: 'SEN310', title: 'Software Requirements Engineering', department: 'SE', creditHours: 3, capacity: 40, enrolled: 39, instructor: 'Ms. Fatima Noor' },
  { code: 'SEN320', title: 'Software Quality Assurance', department: 'SE', creditHours: 3, capacity: 35, enrolled: 12, instructor: 'Mr. Hamza Riaz' },
  { code: 'SEN401', title: 'Software Project Management', department: 'SE', creditHours: 3, capacity: 40, enrolled: 40, instructor: 'Dr. Imran Haider' },
  { code: 'SEN410', title: 'DevOps Engineering', department: 'SE', creditHours: 2, capacity: 30, enrolled: 26, instructor: 'Mr. Ali Raza' },
  { code: 'AIC201', title: 'Machine Learning Fundamentals', department: 'AI', creditHours: 4, capacity: 35, enrolled: 33, instructor: 'Dr. Zainab Malik' },
  { code: 'AIC250', title: 'Artificial Intelligence', department: 'AI', creditHours: 3, capacity: 40, enrolled: 21, instructor: 'Dr. Faisal Mehmood' },
  { code: 'AIC310', title: 'Deep Learning', department: 'AI', creditHours: 3, capacity: 30, enrolled: 30, instructor: 'Dr. Saad Javed' },
  { code: 'AIC330', title: 'Natural Language Processing', department: 'AI', creditHours: 3, capacity: 30, enrolled: 14, instructor: 'Ms. Mariam Aslam' },
  { code: 'AIC350', title: 'Computer Vision', department: 'AI', creditHours: 3, capacity: 25, enrolled: 23, instructor: 'Dr. Omer Farooq' },
  { code: 'DSC220', title: 'Data Visualization', department: 'DS', creditHours: 2, capacity: 30, enrolled: 9, instructor: 'Ms. Rabia Saleem' },
  { code: 'DSC240', title: 'Probability for Data Science', department: 'DS', creditHours: 3, capacity: 40, enrolled: 36, instructor: 'Dr. Tahir Mahmood' },
  { code: 'DSC310', title: 'Big Data Analytics', department: 'DS', creditHours: 3, capacity: 35, enrolled: 35, instructor: 'Dr. Asma Rehman' },
  { code: 'DSC330', title: 'Data Mining', department: 'DS', creditHours: 3, capacity: 35, enrolled: 20, instructor: 'Mr. Waqas Anwar' },
];

export type Student = { name: string; email: string; semester: number };

// One signed-in demo student (auth arrives in Lab 12).
export const me: Student = { name: 'Demo Student', email: 'fa23-bcs-045@cuilahore.edu.pk', semester: 7 };

// Emails that already belong to other students: used to show server-error mapping.
export const TAKEN_EMAILS = new Set(['taken@cuilahore.edu.pk', 'admin@cuilahore.edu.pk']);
