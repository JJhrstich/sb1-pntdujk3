import React from 'react';
import { Card } from '../types';
import { PlayingCard } from './PlayingCard';

interface ResultsProps {
  correctOrder: Card[];
  userOrder: Card[];
  score: number;
  onRestart: () => void;
}

export function Results({ correctOrder, userOrder, score, onRestart }: ResultsProps) {
  const getCardStatus = (index: number): 'correct' | 'incorrect' => {
    return correctOrder[index]?.id === userOrder[index]?.id ? 'correct' : 'incorrect';
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Results</h2>
        <div className={`text-6xl font-bold mb-4 ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
          {score}%
        </div>
        <p className="text-gray-600">
          {score === 100 ? 'Perfect! 🎉' : 
           score >= 80 ? 'Excellent work! 👏' :
           score >= 60 ? 'Good effort! 👍' :
           'Keep practicing! 💪'}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Correct Order:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {correctOrder.map((card, index) => (
              <div key={card.id} className="relative">
                <PlayingCard card={card} />
                <div className="absolute -top-2 -left-2 bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Order:</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {userOrder.map((card, index) => (
              <div key={card.id} className="relative">
                <PlayingCard 
                  card={card} 
                  className={getCardStatus(index) === 'correct' ? 'ring-2 ring-green-500' : 'ring-2 ring-red-500'}
                />
                <div className={`absolute -top-2 -left-2 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold text-white ${
                  getCardStatus(index) === 'correct' ? 'bg-green-600' : 'bg-red-600'
                }`}>
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onRestart}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
        >
          Train Again
        </button>
      </div>
    </div>
  );
}