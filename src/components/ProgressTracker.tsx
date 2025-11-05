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
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Progress</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Overall Progress</span>
            <span className="text-2xl font-bold text-blue-600">{path.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all"
              style={{ width: `${path.progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Modules Completed</span>
            <span className="text-2xl font-bold text-green-600">
              {completedModules}/{totalModules}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full transition-all"
              style={{ width: `${(completedModules / totalModules) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Questions Answered</span>
            <span className="text-2xl font-bold text-purple-600">
              {answeredQuestions}/{totalQuestions}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-purple-600 h-3 rounded-full transition-all"
              style={{ width: totalQuestions > 0 ? `${(answeredQuestions / totalQuestions) * 100}%` : '0%' }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Accuracy</span>
            <span className="text-2xl font-bold text-indigo-600">{accuracy}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600">{totalModules}</div>
          <div className="text-sm text-gray-600">Total Modules</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600">{completedModules}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-600">{totalModules - completedModules}</div>
          <div className="text-sm text-gray-600">Remaining</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-indigo-600">{correctAnswers}</div>
          <div className="text-sm text-gray-600">Correct Answers</div>
        </div>
      </div>
    </div>
  );
}
