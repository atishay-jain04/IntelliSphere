import { 
  LearningPath, 
  LearningAnalytics, 
  ModulePerformance, 
  PerformanceInsight,
  AIRecommendation,
  StudySession 
} from '@/types';
import { aiService } from './aiService';

export const analyticsService = {
  /**
   * Calculate comprehensive analytics for a learning path
   */
  calculateAnalytics(userId: string, path: LearningPath): LearningAnalytics {
    const modulePerformances = this.calculateModulePerformances(path);
    
    const totalQuestionsAttempted = modulePerformances.reduce(
      (sum, mp) => sum + mp.questionsAttempted, 0
    );
    const totalCorrectAnswers = modulePerformances.reduce(
      (sum, mp) => sum + mp.correctAnswers, 0
    );
    const overallAccuracy = totalQuestionsAttempted > 0 
      ? Math.round((totalCorrectAnswers / totalQuestionsAttempted) * 100) 
      : 0;

    const weakAreas = modulePerformances
      .filter(mp => mp.accuracy < 60 && mp.questionsAttempted > 0)
      .map(mp => mp.moduleId);
    
    const strongAreas = modulePerformances
      .filter(mp => mp.accuracy >= 80 && mp.questionsAttempted > 0)
      .map(mp => mp.moduleId);

    const recommendedDifficulty = this.determineDifficulty(overallAccuracy);

    return {
      userId,
      pathId: path.id,
      totalTimeSpent: 0, // This would be tracked in real-time
      totalQuestionsAttempted,
      totalCorrectAnswers,
      overallAccuracy,
      modulePerformances,
      learningStreak: 0, // Would be calculated from database
      lastStudyDate: new Date().toISOString(),
      averageSessionTime: 0, // Would be calculated from study sessions
      weakAreas,
      strongAreas,
      recommendedDifficulty,
      studySessions: [] // Would be fetched from database
    };
  },

  /**
   * Calculate performance for each module
   */
  calculateModulePerformances(path: LearningPath): ModulePerformance[] {
    return path.modules.map(module => {
      const questions = module.questions || [];
      const questionsAttempted = questions.filter(q => q.answered !== undefined).length;
      const correctAnswers = questions.filter(q => q.isCorrect).length;
      const accuracy = questionsAttempted > 0 
        ? Math.round((correctAnswers / questionsAttempted) * 100) 
        : 0;

      return {
        moduleId: module.id,
        moduleName: module.title,
        timeSpent: 0, // Would be tracked in real-time
        questionsAttempted,
        correctAnswers,
        accuracy,
        completedAt: module.completed ? new Date().toISOString() : undefined,
        difficulty: this.determineDifficulty(accuracy)
      };
    });
  },

  /**
   * Determine difficulty level based on accuracy
   */
  determineDifficulty(accuracy: number): 'easy' | 'medium' | 'hard' {
    if (accuracy >= 80) return 'easy';
    if (accuracy >= 60) return 'medium';
    return 'hard';
  },

  /**
   * Generate performance insights
   */
  generateInsights(analytics: LearningAnalytics): PerformanceInsight[] {
    const insights: PerformanceInsight[] = [];

    // Accuracy insight
    if (analytics.overallAccuracy >= 80) {
      insights.push({
        category: 'strength',
        title: 'Excellent Performance',
        description: `You're doing great! Your accuracy of ${analytics.overallAccuracy}% shows strong understanding.`,
        metric: analytics.overallAccuracy
      });
    } else if (analytics.overallAccuracy < 60) {
      insights.push({
        category: 'weakness',
        title: 'Needs Improvement',
        description: `Your accuracy is ${analytics.overallAccuracy}%. Consider reviewing the material and practicing more.`,
        metric: analytics.overallAccuracy
      });
    }

    // Weak areas insight
    if (analytics.weakAreas.length > 0) {
      const weakModules = analytics.modulePerformances
        .filter(mp => analytics.weakAreas.includes(mp.moduleId))
        .map(mp => mp.moduleName)
        .slice(0, 3)
        .join(', ');
      
      insights.push({
        category: 'weakness',
        title: 'Areas to Focus On',
        description: `Consider spending more time on: ${weakModules}`,
        metric: analytics.weakAreas.length
      });
    }

    // Strong areas insight
    if (analytics.strongAreas.length > 0) {
      const strongModules = analytics.modulePerformances
        .filter(mp => analytics.strongAreas.includes(mp.moduleId))
        .map(mp => mp.moduleName)
        .slice(0, 3)
        .join(', ');
      
      insights.push({
        category: 'strength',
        title: 'Your Strengths',
        description: `You're excelling in: ${strongModules}`,
        metric: analytics.strongAreas.length
      });
    }

    // Progress insight
    const completedModules = analytics.modulePerformances.filter(mp => mp.completedAt).length;
    const totalModules = analytics.modulePerformances.length;
    const progressPercentage = Math.round((completedModules / totalModules) * 100);

    if (progressPercentage >= 75) {
      insights.push({
        category: 'improvement',
        title: 'Almost There!',
        description: `You've completed ${progressPercentage}% of the modules. Keep up the momentum!`,
        metric: progressPercentage
      });
    } else if (progressPercentage > 0) {
      insights.push({
        category: 'improvement',
        title: 'Making Progress',
        description: `You've completed ${progressPercentage}% of the modules. Keep going!`,
        metric: progressPercentage
      });
    }

    // Consistency insight
    if (analytics.totalQuestionsAttempted > 10) {
      insights.push({
        category: 'consistency',
        title: 'Active Learner',
        description: `You've attempted ${analytics.totalQuestionsAttempted} questions. Consistent practice is key to success!`,
        metric: analytics.totalQuestionsAttempted
      });
    }

    return insights;
  },

  /**
   * Generate AI-powered recommendations
   */
  async generateRecommendations(analytics: LearningAnalytics, path: LearningPath): Promise<AIRecommendation[]> {
    const recommendations: AIRecommendation[] = [];

    try {
      // Get AI-driven suggestions
      const completedModuleNames = analytics.modulePerformances
        .filter(mp => mp.completedAt)
        .map(mp => mp.moduleName);
      
      const incorrectAnswers = analytics.totalQuestionsAttempted - analytics.totalCorrectAnswers;
      
      const aiSuggestion = await aiService.getAdaptiveSuggestions(
        completedModuleNames,
        incorrectAnswers,
        path.topic
      );

      recommendations.push({
        type: 'motivational',
        message: aiSuggestion,
        actionable: false,
        priority: 'medium'
      });
    } catch (error) {
      console.error('Error generating AI recommendations:', error);
    }

    // Add difficulty adjustment recommendation
    if (analytics.overallAccuracy >= 85 && analytics.totalQuestionsAttempted >= 5) {
      recommendations.push({
        type: 'difficulty_adjustment',
        message: 'You\'re performing excellently! Consider exploring more advanced topics or challenging yourself with harder questions.',
        actionable: true,
        priority: 'medium'
      });
    } else if (analytics.overallAccuracy < 50 && analytics.totalQuestionsAttempted >= 5) {
      recommendations.push({
        type: 'difficulty_adjustment',
        message: 'The material seems challenging. Consider reviewing the basics or asking for additional explanations.',
        actionable: true,
        priority: 'high'
      });
    }

    // Next steps recommendation
    const nextIncompleteModule = path.modules.find(m => !m.completed);
    if (nextIncompleteModule) {
      recommendations.push({
        type: 'next_steps',
        message: `Ready for your next module? Start "${nextIncompleteModule.title}" to continue your learning journey.`,
        actionable: true,
        priority: 'high'
      });
    }

    // Focus area recommendation
    if (analytics.weakAreas.length > 0) {
      const weakestModule = analytics.modulePerformances
        .filter(mp => analytics.weakAreas.includes(mp.moduleId))
        .sort((a, b) => a.accuracy - b.accuracy)[0];
      
      if (weakestModule) {
        recommendations.push({
          type: 'focus_area',
          message: `"${weakestModule.moduleName}" needs attention. Review the material and try the practice questions again.`,
          actionable: true,
          priority: 'high'
        });
      }
    }

    return recommendations;
  },

  /**
   * Calculate learning streak (days)
   */
  calculateStreak(studySessions: StudySession[]): number {
    if (studySessions.length === 0) return 0;

    const sortedSessions = [...studySessions].sort(
      (a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
    );

    let streak = 0;
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (const session of sortedSessions) {
      const sessionDate = new Date(session.startTime);
      sessionDate.setHours(0, 0, 0, 0);

      const daysDiff = Math.floor(
        (currentDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (daysDiff === streak) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  },

  /**
   * Format time duration in human-readable format
   */
  formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  },

  /**
   * Get performance trend (improving, declining, stable)
   */
  getPerformanceTrend(studySessions: StudySession[]): 'improving' | 'declining' | 'stable' {
    if (studySessions.length < 3) return 'stable';

    const recentSessions = studySessions.slice(-5);
    const accuracies = recentSessions.map(s => s.accuracy);
    
    let improvingCount = 0;
    let decliningCount = 0;

    for (let i = 1; i < accuracies.length; i++) {
      if (accuracies[i] > accuracies[i - 1]) improvingCount++;
      else if (accuracies[i] < accuracies[i - 1]) decliningCount++;
    }

    if (improvingCount > decliningCount) return 'improving';
    if (decliningCount > improvingCount) return 'declining';
    return 'stable';
  }
};
