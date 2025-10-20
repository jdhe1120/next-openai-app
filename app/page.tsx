'use client';

import { useChat } from '@ai-sdk/react';
import ChatInput from '@/components/chat-input';
import { useState } from 'react';

type IntensityLevel = 'Mild' | 'Moderate' | 'Intense';

export default function Chat() {
  const [intensity, setIntensity] = useState<IntensityLevel>('Moderate');
  
  const { error, status, sendMessage, messages, regenerate, stop } = useChat({
    body: { intensity },
  });

  const intensityColors = {
    Mild: 'bg-green-100 border-green-400 text-green-800',
    Moderate: 'bg-yellow-100 border-yellow-400 text-yellow-800',
    Intense: 'bg-red-100 border-red-400 text-red-800',
  };

  return (
    <div className="flex flex-col w-full max-w-3xl py-8 mx-auto px-4">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🎭 Devil's Advocate</h1>
        <p className="text-gray-600">Challenge your thinking with thoughtful counterarguments</p>
      </div>

      {/* Intensity Selector */}
      <div className="mb-6 p-4 bg-white rounded-lg shadow-md border border-gray-200">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">Debate Intensity Level</h2>
        <div className="flex gap-3 mb-2">
          {(['Mild', 'Moderate', 'Intense'] as IntensityLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => setIntensity(level)}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                intensity === level
                  ? intensityColors[level]
                  : 'bg-gray-100 text-gray-600 border border-gray-300 hover:bg-gray-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        <div className="text-sm text-gray-600 mt-2">
          Current: <span className="font-semibold">{intensity}</span>
          {intensity === 'Mild' && ' - Gentle, thoughtful counterpoints'}
          {intensity === 'Moderate' && ' - Firm but respectful opposition'}
          {intensity === 'Intense' && ' - Strong, passionate counterarguments'}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 mb-32">
        {messages.map(m => (
          <div
            key={m.id}
            className={`p-4 rounded-lg ${
              m.role === 'user'
                ? 'bg-blue-50 border border-blue-200 ml-8'
                : 'bg-gray-50 border border-gray-200 mr-8'
            }`}
          >
            <div className="font-semibold mb-2 text-sm text-gray-600">
              {m.role === 'user' ? '👤 You' : '🎭 Devil\'s Advocate'}
            </div>
            <div className="whitespace-pre-wrap text-gray-800">
              {m.parts.map((part, idx) => {
                if (part.type === 'text') {
                  return <span key={idx}>{part.text}</span>;
                }
                return null;
              })}
            </div>
          </div>
        ))}

        {(status === 'submitted' || status === 'streaming') && (
          <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 mr-8">
            <div className="font-semibold mb-2 text-sm text-gray-600">
              🎭 Devil's Advocate
            </div>
            <div className="flex items-center space-x-2">
              <div className="animate-pulse text-gray-500">Thinking...</div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200">
            <div className="text-red-600 font-semibold mb-2">An error occurred.</div>
            <button
              type="button"
              className="px-4 py-2 mt-2 text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors"
              onClick={() => regenerate()}
            >
              Retry
            </button>
          </div>
        )}
      </div>

      <ChatInput 
        status={status} 
        onSubmit={text => sendMessage({ text })} 
        stop={stop}
      />
    </div>
  );
}
