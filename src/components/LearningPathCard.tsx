'use client';

import { LearningPath } from '@/types';

interface LearningPathCardProps {
  path: LearningPath;
  onSelect: () => void;
  onDelete: () => void;
}

export default function LearningPathCard({ path, onSelect, onDelete }: LearningPathCardProps) {
  const completedModules = path.modules.filter(m => m.completed).length;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-900">{path.topic}</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="text-red-500 hover:text-red-700 text-sm"
          title="Delete path"
        >
          ✕
        </button>
      </div>
      
      <p className="text-gray-600 mb-4 text-sm">{path.description}</p>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{completedModules}/{path.modules.length} modules</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${path.progress}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500">
          {new Date(path.createdAt).toLocaleDateString()}
        </span>
        <button
          onClick={onSelect}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          Continue Learning
        </button>
      </div>
    </div>
  );
}
