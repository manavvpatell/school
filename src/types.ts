export type SubjectType = 'Science' | 'Maths' | 'English' | 'SS' | 'Computer Science';

export interface SubjectStats {
  averageScore: number;
  lessonsCompleted: number;
  totalLessons: number;
  grade: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  points: number;
  streak: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  badges: Badge[];
  completedQuizzes: Record<string, number>; // quizId -> best score %
  subjectPerformance: Record<SubjectType, SubjectStats>;
  completedChallenges?: string[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  unlockedAt?: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: SubjectType;
  gradeLevel: string;
  durationMinutes: number;
  slides: string[];
  pointsReward: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  subject: SubjectType;
  questions: QuizQuestion[];
  xpReward: number;
}

export interface SyncLog {
  id: string;
  action: 'quiz_completed' | 'lesson_slide' | 'badge_earned' | 'streak_increment';
  details: string;
  timestamp: string;
  pending: boolean;
  pointsEarned: number;
  subject?: SubjectType;
}

export interface LMSConfig {
  platform: 'Canvas' | 'Moodle' | 'Blackboard' | 'Schoology';
  connected: boolean;
  autoGradeSync: boolean;
  autoAttendanceSync: boolean;
  lastSyncTimestamp: string | null;
}

export interface DemoSettings {
  isTeacherView: boolean;
  isOfflineMode: boolean;
  activeStudentId: string;
}
