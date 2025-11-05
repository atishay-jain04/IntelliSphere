'use client';

import { LearningPathModule } from '@/types';

interface ModuleCardProps {
  module: LearningPathModule;
  onSelect: () => void;
  onToggleComplete: () => void;
}

export default function ModuleCard({ module, onSelect, onToggleComplete }: ModuleCardProps) {
  return (
    <div
      className={`border rounded-lg p-5 cursor-pointer transition-all ${
        module.completed
          ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700'
          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-md dark:hover:shadow-lg'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1" onClick={onSelect}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {module.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{module.description}</p>
          <span className="text-xs text-gray-500 dark:text-gray-400">⏱ {module.duration}</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete();
          }}
          className={`ml-4 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
            module.completed
              ? 'bg-green-500 border-green-500 dark:bg-green-600 dark:border-green-600'
              : 'border-gray-300 dark:border-gray-600 hover:border-green-500 dark:hover:border-green-400'
          }`}
          title={module.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {module.completed && <span className="text-white text-sm">✓</span>}
        </button>
      </div>

      {module.completed && (
        <div className="mt-3 pt-3 border-t border-green-200 dark:border-green-700">
          <span className="text-xs text-green-700 dark:text-green-300 font-medium">✓ Completed</span>
        </div>
      )}
    </div>
  );
}
