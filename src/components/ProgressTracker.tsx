'use client';

import { LearningPath } from '@/types';

interface ProgressTrackerProps {
  path: LearningPath;
}

export default function ProgressTracker({ path }: ProgressTrackerProps) {
  const totalModules = path.modules.length;
  const completedModules = path.modules.filter(m => m.completed).length;
  const totalQuestions = path.modules.reduce(
    (acc, m) => acc + (m.questions?.length || 0),
    0
  );
  const answeredQuestions = path.modules.reduce(
    (acc, m) => acc + (m.questions?.filter(q => q.answered !== undefined).length || 0),
    0
  );
  const correctAnswers = path.modules.reduce(
    (acc, m) => acc + (m.questions?.filter(q => q.isCorrect).length || 0),
    0
  );

  const accuracy = answeredQuestions > 0 
    ? Math.round((correctAnswers / answeredQuestions) * 100) 
    : 0;

  return (
    <div className="bg-gradient-to-br from-blue-50 dark:from-blue-900/20 to-indigo-50 dark:to-indigo-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-700">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Your Progress</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Overall Progress</span>
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{path.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className="bg-blue-600 dark:bg-blue-500 h-3 rounded-full transition-all"
              style={{ width: `${path.progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Modules Completed</span>
            <span className="text-2xl font-bold text-green-600 dark:text-green-400">
              {completedModules}/{totalModules}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className="bg-green-600 dark:bg-green-500 h-3 rounded-full transition-all"
              style={{ width: `${(completedModules / totalModules) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Questions Answered</span>
            <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {answeredQuestions}/{totalQuestions}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className="bg-purple-600 dark:bg-purple-500 h-3 rounded-full transition-all"
              style={{ width: totalQuestions > 0 ? `${(answeredQuestions / totalQuestions) * 100}%` : '0%' }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Accuracy</span>
            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{accuracy}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className="bg-indigo-600 dark:bg-indigo-500 h-3 rounded-full transition-all"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-700">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalModules}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Modules</div>
        </div>
        <div className="text-center bg-green-50 dark:bg-green-900/20 rounded-lg p-3 border border-green-200 dark:border-green-700">
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">{completedModules}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
        </div>
        <div className="text-center bg-orange-50 dark:bg-orange-900/20 rounded-lg p-3 border border-orange-200 dark:border-orange-700">
          <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{totalModules - completedModules}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Remaining</div>
        </div>
        <div className="text-center bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-3 border border-indigo-200 dark:border-indigo-700">
          <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{correctAnswers}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Correct Answers</div>
        </div>
      </div>
    </div>
  );
}
