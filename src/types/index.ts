export type RoutePath =
  | 'home'
  | 'about'
  | 'courses'
  | 'teachers'
  | 'pricing'
  | 'contact'
  | 'auth'
  | 'dashboard';

export type AuthMode =
  | 'student-login'
  | 'student-register'
  | 'parent-register'
  | 'teacher-login'
  | 'forgot-password';

export type UserRole = 'student' | 'parent' | 'teacher';

export type Language = 'en' | 'ur';
export type Currency = 'PKR' | 'USD';
export type ThemeMode = 'light' | 'dark';

export interface Course {
  id: string;
  title: string;
  arabicTitle: string;
  category: 'Foundation' | 'Recitation' | 'Memorization' | 'Understanding' | 'Kids';
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  sessionsPerWeek: string;
  ageGroup: string;
  description: string;
  features: string[];
  image?: string;
  featured?: boolean;
  monthlyPKR: number;
  monthlyUSD: number;
  motif: 'star' | 'arch' | 'dome' | 'lattice' | 'crescent' | 'lantern' | 'rosette' | 'octagram';
}

export interface Teacher {
  id: string;
  name: string;
  honorific: string;
  gender: 'Male' | 'Female';
  experienceYears: number;
  qualifications: string[];
  languages: string[];
  specialization: string;
  availability: string;
  timezone: string;
  bio: string;
  image?: string;
  ratingNote: string;
  studentsCount: number;
  location: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  audience: string;
  monthlyPKR: number;
  monthlyUSD: number;
  classesPerWeek: number;
  classDurationMin: number;
  totalClassesMonth: number;
  popular?: boolean;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  course: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Classes' | 'Teachers' | 'Fees' | 'Parents';
}

export interface ScheduledSession {
  id: string;
  courseTitle: string;
  studentName: string;
  teacherName: string;
  day: string;
  timePKT: string;
  timeGMT: string;
  durationMin: number;
  status: 'Upcoming' | 'Completed' | 'Rescheduled' | 'Missed';
  lessonTopic: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  type: 'class' | 'progress' | 'account';
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  courseTitle: string;
  teacherName: string;
  progressPercent: number;
  attendancePercent: number;
  currentLesson: string;
  nextSession: string;
  recentNote: string;
}

export interface TeacherStudent {
  id: string;
  name: string;
  age: number;
  country: string;
  courseTitle: string;
  progressPercent: number;
  attendanceToday: 'Present' | 'Absent' | 'Late' | 'Unmarked';
  currentLesson: string;
  nextClassTime: string;
  lastFeedback: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  country: string;
  timezone: string;
  joinedDate: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}

export interface EnrollmentRecord {
  id: string;
  itemName: string;
  type: 'trial' | 'course' | 'plan' | 'teacher';
  submittedAt: string;
  detail: string;
}
