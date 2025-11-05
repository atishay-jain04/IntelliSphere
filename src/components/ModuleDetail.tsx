'use client';

import { LearningPathModule } from '@/types';
import QuestionCard from './QuestionCard';

interface ModuleDetailProps {
  module: LearningPathModule;
  onBack: () => void;
  onAnswerQuestion: (questionId: string, answer: number) => void;
}

export default function ModuleDetail({ module, onBack, onAnswerQuestion }: ModuleDetailProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center gap-2 transition-colors"
      >
        ← Back to modules
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-6 border border-gray-200 dark:border-gray-700">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{module.title}</h1>
          <p className="text-gray-600 dark:text-gray-400">{module.description}</p>
          <div className="flex gap-4 mt-4 text-sm">
            <span className="text-gray-500 dark:text-gray-400">⏱ {module.duration}</span>
            {module.completed && (
              <span className="text-green-600 dark:text-green-400 font-medium">✓ Completed</span>
            )}
          </div>
        </div>

        {module.summary && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Summary</h2>
            <div className="prose dark:prose-invert max-w-none">
              <div className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
                {module.summary}
              </div>
            </div>
          </div>
        )}

        {module.questions && module.questions.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Practice Questions</h2>
            <div className="space-y-4">
              {module.questions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  onAnswer={(answer) => onAnswerQuestion(question.id, answer)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
