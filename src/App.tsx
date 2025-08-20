import React, { useState, useEffect } from 'react';
import { GamePhase, GameSettings, Card } from './types';
import { getRandomCards, calculateScore } from './utils/cards';
import { Settings } from './components/Settings';
import { MemorizingPhase } from './components/MemorizingPhase';
import { ArrangingPhase } from './components/ArrangingPhase';
import { Results } from './components/Results';

function App() {
  const [phase, setPhase] = useState<GamePhase>('settings');
  const [settings, setSettings] = useState<GameSettings>({
    cardCount: 8,
    timeLimit: 30
  });
  const [cards, setCards] = useState<Card[]>([]);
  const [userArrangement, setUserArrangement] = useState<Card[]>([]);
  const [score, setScore] = useState(0);

  const startGame = () => {
    const gameCards = getRandomCards(settings.cardCount);
    setCards(gameCards);
    setPhase('memorizing');
  };

  const completeMemorizing = () => {
    setPhase('arranging');
  };

  const completeArranging = (arrangement: Card[]) => {
    setUserArrangement(arrangement);
    const gameScore = calculateScore(cards, arrangement);
    setScore(gameScore);
    setPhase('results');
  };

  const restart = () => {
    setCards([]);
    setUserArrangement([]);
    setScore(0);
    setPhase('settings');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      {phase === 'settings' && (
        <Settings
          settings={settings}
          onSettingsChange={setSettings}
          onStartGame={startGame}
        />
      )}

      {phase === 'memorizing' && (
        <MemorizingPhase
          cards={cards}
          timeLimit={settings.timeLimit}
          onPhaseComplete={completeMemorizing}
        />
      )}

      {phase === 'arranging' && (
        <ArrangingPhase
          cards={cards}
          onComplete={completeArranging}
        />
      )}

      {phase === 'results' && (
        <Results
          correctOrder={cards}
          userOrder={userArrangement}
          score={score}
          onRestart={restart}
        />
      )}
    </div>
  );
}

export default App;