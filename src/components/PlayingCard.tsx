import React from 'react';
import { Card } from '../types';

interface PlayingCardProps {
  card: Card;
  className?: string;
  onClick?: () => void;
  isDragging?: boolean;
  showBack?: boolean;
}

const suitSymbols = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠'
};

export function PlayingCard({ card, className = '', onClick, isDragging = false, showBack = false }: PlayingCardProps) {
  if (showBack) {
    return (
      <div 
        className={`w-20 h-28 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg border-2 border-blue-700 flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 ${className}`}
        onClick={onClick}
      >
        <div className="text-white text-xs font-bold opacity-50">CARD</div>
      </div>
    );
  }

  return (
    <div 
      className={`w-20 h-28 bg-white rounded-lg border-2 border-gray-300 flex flex-col justify-between p-2 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg ${isDragging ? 'opacity-50 scale-95' : ''} ${className}`}
      onClick={onClick}
    >
      <div className={`text-sm font-bold ${card.color === 'red' ? 'text-red-500' : 'text-black'}`}>
        <div>{card.value}</div>
        <div>{suitSymbols[card.suit]}</div>
      </div>
      
      <div className={`text-3xl ${card.color === 'red' ? 'text-red-500' : 'text-black'} flex items-center justify-center flex-1`}>
        {suitSymbols[card.suit]}
      </div>
      
      <div className={`text-sm font-bold ${card.color === 'red' ? 'text-red-500' : 'text-black'} transform rotate-180 text-right`}>
        <div>{card.value}</div>
        <div>{suitSymbols[card.suit]}</div>
      </div>
    </div>
  );
}