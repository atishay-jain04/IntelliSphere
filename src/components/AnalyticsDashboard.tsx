'use client';

import { useState, useEffect } from 'react';
import { 
  Target, 
  AlertCircle, 
  TrendingUp, 
  BarChart, 
  Star, 
  Scale, 
  Rocket, 
  Lightbulb,
  CheckCircle2,
  FileText,
  Book
} from 'lucide-react';
import { 
  LearningPath, 
  LearningAnalytics, 
  PerformanceInsight,
  AIRecommendation 
} from '@/types';
import { analyticsService } from '@/lib/analyticsService';

interface AnalyticsDashboardProps {
  path: LearningPath;
  userId: string;
}

export default function AnalyticsDashboard({ path, userId }: AnalyticsDashboardProps) {
  const [analytics, setAnalytics] = useState<LearningAnalytics | null>(null);
  const [insights, setInsights] = useState<PerformanceInsight[]>([]);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showRecommendations, setShowRecommendations] = useState(true);

  useEffect(() => {
    loadAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, userId]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      // Calculate analytics
      const calculatedAnalytics = analyticsService.calculateAnalytics(userId, path);
      setAnalytics(calculatedAnalytics);

      // Generate insights
      const generatedInsights = analyticsService.generateInsights(calculatedAnalytics);
      setInsights(generatedInsights);

      // Generate AI recommendations
      const generatedRecommendations = await analyticsService.generateRecommendations(
        calculatedAnalytics,
        path
      );
      setRecommendations(generatedRecommendations);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'strength': return 'bg-green-100 text-green-800 border-green-300';
      case 'weakness': return 'bg-red-100 text-red-800 border-red-300';
      case 'improvement': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'consistency': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'strength': return <CheckCircle2 className="w-6 h-6 text-green-600" />;
      case 'weakness': return <AlertCircle className="w-6 h-6 text-red-600" />;
      case 'improvement': return <TrendingUp className="w-6 h-6 text-blue-600" />;
      case 'consistency': return <Target className="w-6 h-6 text-purple-600" />;
      default: return <BarChart className="w-6 h-6 text-gray-600" />;
    }
  };

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'motivational': return <Star className="w-6 h-6 text-yellow-500" />;
      case 'focus_area': return <Target className="w-6 h-6 text-orange-500" />;
      case 'difficulty_adjustment': return <Scale className="w-6 h-6 text-blue-500" />;
      case 'next_steps': return <Rocket className="w-6 h-6 text-purple-500" />;
      default: return <Lightbulb className="w-6 h-6 text-amber-500" />;
    }
  };

  const getRecommendationColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getDifficultyBadge = (difficulty: 'easy' | 'medium' | 'hard') => {
    const colors = {
      easy: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      hard: 'bg-red-100 text-red-800'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[difficulty]}`}>
        {difficulty.toUpperCase()}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center">
          <div className="animate-spin h-8 w-8 border-4 border-blue-600 dark:border-blue-500 border-t-transparent rounded-full"></div>
          <span className="ml-3 text-gray-600 dark:text-gray-400">Loading analytics...</span>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="text-gray-600 dark:text-gray-400 text-center">No analytics data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-6 text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <BarChart className="w-8 h-8" />
          Learning Analytics
        </h2>
        <p className="text-blue-100">Track your progress and get personalized insights</p>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Overall Accuracy</span>
            <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{analytics.overallAccuracy}%</div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
            <div
              className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all"
              style={{ width: `${analytics.overallAccuracy}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Questions Attempted</span>
            <FileText className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">{analytics.totalQuestionsAttempted}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {analytics.totalCorrectAnswers} correct
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Recommended Level</span>
            <Scale className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="mt-2">
            {getDifficultyBadge(analytics.recommendedDifficulty)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Based on performance
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Strong Areas</span>
            <Star className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{analytics.strongAreas.length}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {analytics.weakAreas.length} need focus
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      {recommendations.length > 0 && showRecommendations && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              🤖 AI-Powered Recommendations
            </h3>
            <button
              onClick={() => setShowRecommendations(false)}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
            >
              ✕
            </button>
          </div>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 dark:bg-gray-700/50 ${getRecommendationColor(rec.priority)}`}
              >
                <div className="flex items-start gap-3">
                  <div>{getRecommendationIcon(rec.type)}</div>
                  <div className="flex-1">
                    <p className="text-gray-800 dark:text-gray-200 font-medium">{rec.message}</p>
                    {rec.actionable && (
                      <span className="inline-block mt-2 text-xs bg-white dark:bg-gray-600 px-2 py-1 rounded border border-gray-300 dark:border-gray-500 text-gray-600 dark:text-gray-300">
                        Actionable
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Performance Insights */}
      {insights.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Lightbulb className="w-6 h-6" />
            Performance Insights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.map((insight, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${getCategoryColor(insight.category)} dark:opacity-90`}
              >
                <div className="flex items-start gap-3">
                  <div>{getCategoryIcon(insight.category)}</div>
                  <div className="flex-1">
                    <h4 className="font-bold mb-1">{insight.title}</h4>
                    <p className="text-sm">{insight.description}</p>
                    {insight.metric !== undefined && (
                      <div className="mt-2 text-lg font-bold">{insight.metric}%</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Module Performance Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Book className="w-6 h-6" />
            Module Performance
          </h3>
        <div className="space-y-4">
          {analytics.modulePerformances.map((mp, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md dark:hover:shadow-lg transition-shadow bg-white dark:bg-gray-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{mp.moduleName}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {mp.questionsAttempted} questions attempted
                    </span>
                    {mp.completedAt && (
                      <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded-full">
                        ✓ Completed
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{mp.accuracy}%</div>
                  {getDifficultyBadge(mp.difficulty)}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    mp.accuracy >= 80 ? 'bg-green-500 dark:bg-green-500' :
                    mp.accuracy >= 60 ? 'bg-yellow-500 dark:bg-yellow-500' :
                    'bg-red-500 dark:bg-red-500'
                  }`}
                  style={{ width: `${mp.accuracy}%` }}
                />
              </div>

              <div className="mt-2 flex justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>{mp.correctAnswers} correct</span>
                <span>{mp.questionsAttempted - mp.correctAnswers} incorrect</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Visual Performance Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-6 h-6" />
            Performance Visualization
          </h3>
        <div className="space-y-6">
          {/* Accuracy Distribution */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Accuracy by Module</h4>
            <div className="space-y-2">
              {analytics.modulePerformances.map((mp, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-32 text-sm text-gray-600 dark:text-gray-400 truncate">{mp.moduleName}</div>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-6 relative overflow-hidden">
                    <div
                      className={`h-6 rounded-full transition-all flex items-center justify-end pr-2 ${
                        mp.accuracy >= 80 ? 'bg-green-500 dark:bg-green-600' :
                        mp.accuracy >= 60 ? 'bg-yellow-500 dark:bg-yellow-600' :
                        'bg-red-500 dark:bg-red-600'
                      }`}
                      style={{ width: `${mp.accuracy}%` }}
                    >
                      <span className="text-xs font-bold text-white">{mp.accuracy}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
