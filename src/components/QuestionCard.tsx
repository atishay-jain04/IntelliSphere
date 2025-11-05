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
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{question.question}</h3>
      
      <div className="space-y-2 mb-4">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrectOption = index === question.correctAnswer;
          
          let bgColor = 'bg-white hover:bg-gray-100';
          let borderColor = 'border-gray-300';
          
          if (isAnswered) {
            if (isSelected) {
              if (isCorrect) {
                bgColor = 'bg-green-100';
                borderColor = 'border-green-500';
              } else {
                bgColor = 'bg-red-100';
                borderColor = 'border-red-500';
              }
            } else if (isCorrectOption) {
              bgColor = 'bg-green-50';
              borderColor = 'border-green-300';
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
                <span className="font-medium mr-3 text-gray-700">
                  {String.fromCharCode(65 + index)}.
                </span>
                <span className="text-gray-800">{option}</span>
                {isAnswered && isCorrectOption && (
                  <span className="ml-auto text-green-600">✓</span>
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <span className="ml-auto text-red-600">✗</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && question.explanation && (
        <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50' : 'bg-blue-50'}`}>
          <p className="text-sm font-medium mb-1">
            {isCorrect ? '✓ Correct!' : 'ℹ Explanation:'}
          </p>
          <p className="text-sm text-gray-700">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
