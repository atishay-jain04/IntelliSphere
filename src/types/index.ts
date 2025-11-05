export interface LearningPathModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  completed: boolean;
  summary?: string;
  questions?: Question[];
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  answered?: number;
  isCorrect?: boolean;
}

export interface LearningPath {
  id: string;
  topic: string;
  description: string;
  modules: LearningPathModule[];
  progress: number;
  createdAt: string;
}

export interface UserProgress {
  pathId: string;
  completedModules: string[];
  lastAccessed: string;
  overallProgress: number;
}

// Phase 4: Analytics Types
export interface QuestionPerformance {
  questionId: string;
  attempts: number;
  correctAttempts: number;
  lastAttempted: string;
  timeSpent?: number; // in seconds
}

export interface ModulePerformance {
  moduleId: string;
  moduleName: string;
  timeSpent: number; // in seconds
  questionsAttempted: number;
  correctAnswers: number;
  accuracy: number; // percentage
  completedAt?: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface LearningAnalytics {
  userId: string;
  pathId: string;
  totalTimeSpent: number; // in seconds
  totalQuestionsAttempted: number;
  totalCorrectAnswers: number;
  overallAccuracy: number; // percentage
  modulePerformances: ModulePerformance[];
  learningStreak: number; // consecutive days
  lastStudyDate: string;
  averageSessionTime: number; // in seconds
  weakAreas: string[]; // module IDs with low performance
  strongAreas: string[]; // module IDs with high performance
  recommendedDifficulty: 'easy' | 'medium' | 'hard';
  studySessions: StudySession[];
}

export interface StudySession {
  id: string;
  startTime: string;
  endTime: string;
  duration: number; // in seconds
  modulesStudied: string[];
  questionsAnswered: number;
  accuracy: number;
}

export interface AIRecommendation {
  type: 'motivational' | 'focus_area' | 'difficulty_adjustment' | 'next_steps';
  message: string;
  actionable: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface PerformanceInsight {
  category: 'strength' | 'weakness' | 'improvement' | 'consistency';
  title: string;
  description: string;
  metric?: number;
}
