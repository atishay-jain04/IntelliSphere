'use client';

import { Question } from '@/types';
import { useState } from 'react';

interface QuestionCardProps {
  question: Question;
  onAnswer: (answer: number) => void;
}

export default function QuestionCard({ question, onAnswer }: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(
    question.answered !== undefined ? question.answered : null
  );
  const [showExplanation, setShowExplanation] = useState(false);

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    onAnswer(index);
    setShowExplanation(true);
  };

  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{question.question}</h3>

      <div className="space-y-2 mb-4">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrectOption = index === question.correctAnswer;

          let bgColor = 'bg-white dark:bg-gray-600 hover:bg-gray-100 dark:hover:bg-gray-500';
          let borderColor = 'border-gray-300 dark:border-gray-500';
          const textColor = 'text-gray-700 dark:text-gray-200';

          if (isAnswered) {
            if (isSelected) {
              if (isCorrect) {
                bgColor = 'bg-green-100 dark:bg-green-900/30';
                borderColor = 'border-green-500 dark:border-green-600';
              } else {
                bgColor = 'bg-red-100 dark:bg-red-900/30';
                borderColor = 'border-red-500 dark:border-red-600';
              }
            } else if (isCorrectOption) {
              bgColor = 'bg-green-50 dark:bg-green-900/20';
              borderColor = 'border-green-300 dark:border-green-700';
            }
          }

          return (
            <button
              key={index}
              onClick={() => !isAnswered && handleAnswerSelect(index)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${bgColor} ${borderColor} ${
                !isAnswered ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <div className="flex items-center">
                <span className={`font-medium mr-3 ${textColor}`}>
                  {String.fromCharCode(65 + index)}.
                </span>
                <span className={textColor}>{option}</span>
                {isAnswered && isCorrectOption && (
                  <span className="ml-auto text-green-600 dark:text-green-400">✓</span>
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <span className="ml-auto text-red-600 dark:text-red-400">✗</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && question.explanation && (
        <div
          className={`p-4 rounded-lg ${
            isCorrect
              ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
              : 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
          }`}
        >
          <p className={`text-sm font-medium mb-1 ${isCorrect ? 'text-green-800 dark:text-green-300' : 'text-blue-800 dark:text-blue-300'}`}>
            {isCorrect ? '✓ Correct!' : 'ℹ Explanation:'}
          </p>
          <p className={`text-sm ${isCorrect ? 'text-green-700 dark:text-green-400' : 'text-blue-700 dark:text-blue-400'}`}>{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
