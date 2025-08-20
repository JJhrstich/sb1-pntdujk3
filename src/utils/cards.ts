import { Card } from '../types';

const suits: Array<'hearts' | 'diamonds' | 'clubs' | 'spades'> = ['hearts', 'diamonds', 'clubs', 'spades'];
const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export function generateDeck(): Card[] {
  const deck: Card[] = [];
  
  suits.forEach(suit => {
    values.forEach(value => {
      deck.push({
        id: `${value}_${suit}`,
        suit,
        value,
        color: suit === 'hearts' || suit === 'diamonds' ? 'red' : 'black'
      });
    });
  });
  
  return deck;
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getRandomCards(count: number): Card[] {
  const fullDeck = generateDeck();
  const shuffled = shuffleArray(fullDeck);
  return shuffled.slice(0, count);
}

export function calculateScore(correctOrder: Card[], userOrder: Card[]): number {
  let correct = 0;
  for (let i = 0; i < correctOrder.length; i++) {
    if (correctOrder[i]?.id === userOrder[i]?.id) {
      correct++;
    }
  }
  return Math.round((correct / correctOrder.length) * 100);
}