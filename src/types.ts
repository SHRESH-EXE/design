export interface StudentProfile {
  name: string;
  regNo: string;
  rollNo: string;
  program: string;
  specialization: string;
  section: string;
  semester: number;
  batch: string;
  school: string;
  hostel: string;
  roomNo: string;
  cgpa: string;
  bloodGroup: string;
  emergencyContact: string;
  mentor: string;
  mentorEmail: string;
  uid: string;
  avatarUrl: string;
}

export type PlatformId = 'ums' | 'myclass' | 'lpulive' | 'neocolab' | 'oas' | 'seating' | 'digitalid';

export interface UnifiedPlatform {
  id: PlatformId;
  name: string;
  fullName: string;
  description: string;
  status: 'connected' | 'syncing' | 'offline';
  lastSync: string;
  tokenExpiry: string;
  features: string[];
}

export interface SubjectAttendance {
  code: string;
  title: string;
  faculty: string;
  attended: number;
  conducted: number;
  percentage: number;
  type: 'Lecture' | 'Lab';
  credits: number;
  nextClassTime: string;
  room: string;
  block: string;
}

export interface ScheduleItem {
  id: string;
  courseCode: string;
  courseTitle: string;
  startTime: string;
  endTime: string;
  block: string;
  room: string;
  floor: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  faculty: string;
  type: 'Theory' | 'Lab';
  countdownMinutes?: number;
  wing: string;
}

export type DeadlineFilter = 'All' | 'Urgent' | 'Labs' | 'Exams';

export interface DeadlineItem {
  id: string;
  title: string;
  courseCode: string;
  courseName: string;
  platform: 'NeoColab' | 'OAS' | 'MyClass' | 'UMS' | 'Seating Plan';
  platformId: PlatformId;
  dueDate: string;
  dueTime: string;
  relativeDue: string;
  category: 'Labs' | 'Exams' | 'Assignments' | 'Administrative';
  urgent: boolean;
  status: 'pending' | 'submitted' | 'active_now';
  pointsOrWeightage: string;
  workspaceTarget?: 'neocolab' | 'oas' | 'seating';
}

export interface NoticeItem {
  id: string;
  title: string;
  category: 'urgent_academic' | 'general_events';
  department: string;
  date: string;
  time: string;
  read: boolean;
  pinned: boolean;
  aiSummary: string;
  fullBody: string;
  referenceNo: string;
  urgencyBadge: 'Critical' | 'Important' | 'Notice' | 'Event';
  tags: string[];
}

export interface WayfindingStep {
  step: number;
  instruction: string;
  distance: string;
  time: string;
  icon: 'walk' | 'door' | 'stairs' | 'elevator' | 'marker';
}

export interface CodingTestCase {
  id: number;
  input: string;
  expectedOutput: string;
  passed?: boolean;
  actualOutput?: string;
  executionTime?: string;
}

export interface OASQuestion {
  id: number;
  question: string;
  latex?: string;
  options: { id: string; label: string; text: string; isCorrect?: boolean }[];
  markedForReview: boolean;
  selectedOption: string | null;
}

export type ActiveScreen = 'dashboard' | 'notices' | 'deadlines' | 'neocolab' | 'oas' | 'seating' | 'profile';
