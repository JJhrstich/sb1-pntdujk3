import React, { useState } from 'react';
import { Card } from '../types';
import { PlayingCard } from './PlayingCard';
import { shuffleArray } from '../utils/cards';

interface ArrangingPhaseProps {
  cards: Card[];
  onComplete: (arrangement: Card[]) => void;
}

export function ArrangingPhase({ cards, onComplete }: ArrangingPhaseProps) {
  const [shuffledCards] = useState(() => shuffleArray([...cards]));
  const [arrangement, setArrangement] = useState<Card[]>([]);
  const [availableCards, setAvailableCards] = useState<Card[]>(shuffledCards);

  const handleCardSelect = (card: Card) => {
    if (arrangement.length < cards.length) {
      setArrangement([...arrangement, card]);
      setAvailableCards(availableCards.filter(c => c.id !== card.id));
    }
  };

  const handleRemoveFromArrangement = (index: number) => {
    const removedCard = arrangement[index];
    setArrangement(arrangement.filter((_, i) => i !== index));
    setAvailableCards([...availableCards, removedCard]);
  };

  const handleSubmit = () => {
    if (arrangement.length === cards.length) {
      onComplete(arrangement);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Arrange the Cards in Order
      </h2>
      
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-700 mb-4">Your Arrangement:</h3>
        <div className="min-h-32 border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
          {arrangement.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Click cards below to add them in order</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {arrangement.map((card, index) => (
                <div key={card.id} className="relative">
                  <PlayingCard 
                    card={card} 
                    onClick={() => handleRemoveFromArrangement(index)}
                    className="hover:shadow-lg"
                  />
                  <div className="absolute -top-2 -left-2 bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-700 mb-4">Available Cards:</h3>
        <div className="flex flex-wrap gap-3 justify-center">
          {availableCards.map((card) => (
            <PlayingCard 
              key={card.id}
              card={card} 
              onClick={() => handleCardSelect(card)}
              className="hover:shadow-lg"
            />
          ))}
        </div>
      </div>
      
      <div className="text-center">
        <button
          onClick={handleSubmit}
          disabled={arrangement.length !== cards.length}
          className={`px-8 py-3 rounded-lg font-semibold transition-colors duration-200 ${
            arrangement.length === cards.length
              ? 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Submit Arrangement
        </button>
        <p className="text-sm text-gray-500 mt-2">
          {arrangement.length} / {cards.length} cards arranged
        </p>
      </div>
    </div>
  );
}