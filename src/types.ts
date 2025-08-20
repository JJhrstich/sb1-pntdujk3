export interface Card {
  id: string;
  suit: 'hearts' | 'diamonds' | 'clubs' | 'spades';
  value: string;
  color: 'red' | 'black';
}

export interface GameSettings {
  cardCount: number;
  timeLimit: number; // in seconds, 0 for no limit
}

export type GamePhase = 'settings' | 'memorizing' | 'arranging' | 'results';

export interface GameState {
  phase: GamePhase;
  cards: Card[];
  userArrangement: Card[];
  correctOrder: Card[];
  score: number;
  startTime: number;
  timeRemaining: number;
}