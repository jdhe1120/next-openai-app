/**
 * Devil's Advocate Chat Interface
 * 
 * Main chat page with three debate intensity levels (Mild, Moderate, Intense).
 * Streams AI responses from GPT-5-mini that challenge user statements.
 * Features: empty state welcome, compact header with intensity pills, asymmetric message bubbles,
 * animated entry, gradient backgrounds. Passes intensity to API route for tone control.
 * 
 * Recent Changes:
 * - 2025-10: Complete UI redesign with modern aesthetics, improved accessibility, responsive layout
 */
'use client';

import { useChat } from '@ai-sdk/react';
import ChatInput from '@/components/chat-input';
import { useState } from 'react';

type IntensityLevel = 'Mild' | 'Moderate' | 'Intense';

export default function Chat() {
  const [intensity, setIntensity] = useState<IntensityLevel>('Moderate');
  
  const { error, status, sendMessage, messages, regenerate, stop } = useChat({
    // @ts-expect-error - body prop is valid but not in type definition
    body: { intensity },
  });

  const intensityConfig = {
    Mild: {
      active: 'bg-mild text-mild-foreground',
      inactive: 'bg-card hover:bg-mild/20 text-foreground',
      label: 'Gentle, thoughtful counterpoints'
    },
    Moderate: {
      active: 'bg-moderate text-moderate-foreground',
      inactive: 'bg-card hover:bg-moderate/20 text-foreground',
      label: 'Firm but respectful opposition'
    },
    Intense: {
      active: 'bg-intense text-intense-foreground',
      inactive: 'bg-card hover:bg-intense/20 text-foreground',
      label: 'Strong, passionate counterarguments'
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card/90 backdrop-blur-xl border-b border-border/50 shadow-soft">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-2xl shadow-soft">
                🎭
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold tracking-tight">Devil's Advocate</h1>
                <p className="hidden sm:block text-xs text-muted-foreground">Challenge your thinking</p>
              </div>
            </div>

            {/* Compact Intensity Selector */}
            <div className="flex gap-1.5 bg-muted/50 rounded-full p-1 shadow-soft">
              {(['Mild', 'Moderate', 'Intense'] as IntensityLevel[]).map((level) => (
                <button
                  key={level}
                  onClick={() => setIntensity(level)}
                  className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    intensity === level
                      ? intensityConfig[level].active + ' shadow-soft scale-105'
                      : intensityConfig[level].inactive
                  }`}
                  title={intensityConfig[level].label}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-32">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full min-h-[400px]">
            <div className="text-center max-w-md">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl flex items-center justify-center text-4xl">
                🎭
              </div>
              <h2 className="text-2xl font-bold mb-3">Ready to Challenge Your Ideas?</h2>
              <p className="text-muted-foreground mb-6">
                Make a bold statement below, and I'll present thoughtful counterarguments to test your perspective.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full text-xs text-muted-foreground">
                <span>Current intensity:</span>
                <span className="font-semibold text-foreground">{intensity}</span>
              </div>
            </div>
          </div>
        )}
        
        <div className="space-y-4 sm:space-y-6">
          {messages.map((m, index) => (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className={`group max-w-[85%] sm:max-w-[75%] ${
                  m.role === 'user'
                    ? 'bg-gradient-to-br from-foreground to-foreground/90 text-background'
                    : 'bg-card border-2 border-border/50 hover:border-border transition-colors'
                }`}
                style={{
                  borderRadius: m.role === 'user' ? '24px 24px 4px 24px' : '24px 24px 24px 4px',
                  padding: '20px',
                  boxShadow: m.role === 'user' 
                    ? '0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08)'
                    : '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)'
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    m.role === 'user' 
                      ? 'bg-background/20 text-background' 
                      : 'bg-primary/10 text-foreground'
                  }`}>
                    {m.role === 'user' ? '👤' : '🎭'}
                  </div>
                  <span className={`text-xs font-semibold ${
                    m.role === 'user' ? 'text-background/80' : 'text-muted-foreground'
                  }`}>
                    {m.role === 'user' ? 'You' : 'Devil\'s Advocate'}
                  </span>
                </div>
                <div className={`whitespace-pre-wrap text-[15px] leading-relaxed ${
                  m.role === 'user' ? 'text-background' : 'text-foreground'
                }`}>
                  {m.parts.map((part, idx) => {
                    if (part.type === 'text') {
                      return <span key={idx}>{part.text}</span>;
                    }
                    return null;
                  })}
                </div>
              </div>
            </div>
          ))}

          {(status === 'submitted' || status === 'streaming') && (
            <div className="flex justify-start animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="max-w-[85%] sm:max-w-[75%] bg-card border-2 border-border/50 p-5"
                style={{
                  borderRadius: '24px 24px 24px 4px',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)'
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs bg-primary/10">
                    🎭
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">Devil's Advocate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-center animate-in fade-in zoom-in-95 duration-300">
              <div className="max-w-md p-6 rounded-3xl bg-gradient-to-br from-destructive/10 to-destructive/5 border-2 border-destructive/20 shadow-soft-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center text-xl">
                    ⚠️
                  </div>
                  <div>
                    <div className="text-destructive font-bold text-sm">Connection Error</div>
                    <div className="text-destructive/70 text-xs">Failed to get response</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="w-full px-5 py-3 text-sm font-semibold text-destructive-foreground bg-destructive rounded-2xl hover:bg-destructive/90 transition-all shadow-soft active:scale-95"
                  onClick={() => regenerate()}
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <ChatInput 
        status={status} 
        onSubmit={text => sendMessage({ text })} 
        stop={stop}
      />
    </div>
  );
}
