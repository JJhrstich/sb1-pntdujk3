import React from 'react';
import { GameSettings } from '../types';

interface SettingsProps {
  settings: GameSettings;
  onSettingsChange: (settings: GameSettings) => void;
  onStartGame: () => void;
}

export function Settings({ settings, onSettingsChange, onStartGame }: SettingsProps) {
  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Card Memory Trainer</h1>
      <p className="text-gray-600 text-center mb-8">Train your memory by memorizing card sequences</p>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Cards: {settings.cardCount}
          </label>
          <input
            type="range"
            min="4"
            max="20"
            value={settings.cardCount}
            onChange={(e) => onSettingsChange({ ...settings, cardCount: parseInt(e.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>4</span>
            <span>20</span>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Time Limit: {settings.timeLimit === 0 ? 'No limit' : `${settings.timeLimit}s`}
          </label>
          <input
            type="range"
            min="0"
            max="120"
            step="5"
            value={settings.timeLimit}
            onChange={(e) => onSettingsChange({ ...settings, timeLimit: parseInt(e.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>No limit</span>
            <span>120s</span>
          </div>
        </div>
        
        <button
          onClick={onStartGame}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
        >
          Start Training
        </button>
      </div>
    </div>
  );
}