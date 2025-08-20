import React, { useEffect, useState } from 'react';
import { Card } from '../types';
import { PlayingCard } from './PlayingCard';

interface MemorizingPhaseProps {
  cards: Card[];
  timeLimit: number;
  onPhaseComplete: () => void;
}

export function MemorizingPhase({ cards, timeLimit, onPhaseComplete }: MemorizingPhaseProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);

  useEffect(() => {
    if (timeLimit > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            onPhaseComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [timeLimit, onPhaseComplete]);

  const handleCardClick = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      onPhaseComplete();
    }
  };

  const progress = ((currentCardIndex + 1) / cards.length) * 100;

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Memorize the Cards</h2>
        {timeLimit > 0 && (
          <div className="bg-blue-100 px-3 py-1 rounded-full">
            <span className="text-blue-600 font-semibold">{timeRemaining}s</span>
          </div>
        )}
      </div>
      
      <div className="mb-6">
        <div className="bg-gray-200 rounded-full h-2 mb-4">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-gray-600">Card {currentCardIndex + 1} of {cards.length}</p>
      </div>
      
      <div className="flex justify-center mb-6">
        <PlayingCard 
          card={cards[currentCardIndex]} 
          onClick={handleCardClick}
          className="transform hover:scale-110"
        />
      </div>
      
      <p className="text-gray-500 text-sm">
        {currentCardIndex < cards.length - 1 ? 'Click to continue' : 'Click to start arranging'}
      </p>
    </div>
  );
}