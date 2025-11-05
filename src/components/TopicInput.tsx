'use client';

import { useState } from 'react';

interface TopicInputProps {
  onGeneratePath: (topic: string) => void;
}

export default function TopicInput({ onGeneratePath }: TopicInputProps) {
  const [topic, setTopic] = useState('');
  const [suggestions] = useState(['React.js', 'Python Programming', 'Machine Learning']);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGeneratePath(topic.trim());
      setTopic('');
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onGeneratePath(suggestion);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic you want to learn (e.g., React, Python, ML)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={!topic.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
          >
            Generate Path
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-gray-600 self-center">Quick start:</span>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => handleSuggestionClick(suggestion)}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
