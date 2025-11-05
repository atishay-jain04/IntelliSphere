import { LearningPath, UserProgress } from '@/types';

const STORAGE_KEYS = {
  LEARNING_PATHS: 'intellisphere_learning_paths',
  USER_PROGRESS: 'intellisphere_user_progress',
  CURRENT_PATH: 'intellisphere_current_path'
};

export const storage = {
  saveLearningPath(path: LearningPath): void {
    if (typeof window === 'undefined') return;
    
    try {
      const paths = this.getAllLearningPaths();
      const existingIndex = paths.findIndex(p => p.id === path.id);
      
      if (existingIndex >= 0) {
        paths[existingIndex] = path;
      } else {
        paths.push(path);
      }
      
      localStorage.setItem(STORAGE_KEYS.LEARNING_PATHS, JSON.stringify(paths));
    } catch (error) {
      console.error('Error saving learning path:', error);
    }
  },

  getAllLearningPaths(): LearningPath[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.LEARNING_PATHS);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error getting learning paths:', error);
      return [];
    }
  },

  getLearningPath(id: string): LearningPath | null {
    const paths = this.getAllLearningPaths();
    return paths.find(p => p.id === id) || null;
  },

  deleteLearningPath(id: string): void {
    if (typeof window === 'undefined') return;
    
    try {
      const paths = this.getAllLearningPaths();
      const filtered = paths.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEYS.LEARNING_PATHS, JSON.stringify(filtered));
      
      if (this.getCurrentPathId() === id) {
        this.setCurrentPathId(null);
      }
    } catch (error) {
      console.error('Error deleting learning path:', error);
    }
  },

  setCurrentPathId(pathId: string | null): void {
    if (typeof window === 'undefined') return;
    
    try {
      if (pathId) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_PATH, pathId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_PATH);
      }
    } catch (error) {
      console.error('Error setting current path:', error);
    }
  },

  getCurrentPathId(): string | null {
    if (typeof window === 'undefined') return null;
    
    try {
      return localStorage.getItem(STORAGE_KEYS.CURRENT_PATH);
    } catch (error) {
      console.error('Error getting current path:', error);
      return null;
    }
  },

  updateModuleProgress(pathId: string, moduleId: string, completed: boolean): void {
    const path = this.getLearningPath(pathId);
    if (!path) return;

    const learningModule = path.modules.find(m => m.id === moduleId);
    if (learningModule) {
      learningModule.completed = completed;

      const completedCount = path.modules.filter(m => m.completed).length;
      path.progress = Math.round((completedCount / path.modules.length) * 100);

      this.saveLearningPath(path);
    }
  },

  saveQuestionAnswer(pathId: string, moduleId: string, questionId: string, answer: number): void {
    const path = this.getLearningPath(pathId);
    if (!path) return;

    const learningModule = path.modules.find(m => m.id === moduleId);
    if (!learningModule || !learningModule.questions) return;

    const question = learningModule.questions.find(q => q.id === questionId);
    if (question) {
      question.answered = answer;
      question.isCorrect = answer === question.correctAnswer;
      this.saveLearningPath(path);
    }
  },

  getUserProgress(pathId: string): UserProgress {
    const path = this.getLearningPath(pathId);
    if (!path) {
      return {
        pathId,
        completedModules: [],
        lastAccessed: new Date().toISOString(),
        overallProgress: 0
      };
    }

    return {
      pathId,
      completedModules: path.modules.filter(m => m.completed).map(m => m.id),
      lastAccessed: new Date().toISOString(),
      overallProgress: path.progress
    };
  },

  clearAll(): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(STORAGE_KEYS.LEARNING_PATHS);
      localStorage.removeItem(STORAGE_KEYS.USER_PROGRESS);
      localStorage.removeItem(STORAGE_KEYS.CURRENT_PATH);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
};
