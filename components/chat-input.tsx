/**
 * Chat Input Component
 * 
 * Auto-resizing textarea with send/stop buttons. Handles Enter to send (Shift+Enter for newline).
 * Shows "Press Enter" hint when text is ready. Buttons adapt to mobile (icons) vs desktop (text).
 * Disabled during streaming. Passes text to parent via onSubmit callback.
 * 
 * Recent Changes:
 * - 2025-10: Redesigned with rounded-full buttons, gradient backgrounds, mobile-responsive icons
 */
import { useState, useRef, useEffect } from 'react';

export default function ChatInput({
  status,
  onSubmit,
  stop,
}: {
  status: string;
  onSubmit: (text: string) => void;
  stop?: () => void;
}) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [text]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/98 backdrop-blur-2xl border-t border-border/50 shadow-soft-lg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <form
          onSubmit={e => {
            e.preventDefault();
            if (text.trim() === '') return;
            onSubmit(text);
            setText('');
          }}
          className="flex gap-2 sm:gap-3 items-end"
        >
          <div className="flex-1 relative">
            <label htmlFor="message-input" className="sr-only">
              Make a statement to be challenged
            </label>
            <div className="relative">
              <textarea
                ref={textareaRef}
                id="message-input"
                className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-muted/70 border-2 border-border/50 rounded-3xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 disabled:opacity-50 disabled:cursor-not-allowed resize-none text-[15px] leading-relaxed placeholder:text-muted-foreground/70 transition-all hover:border-border"
                placeholder="Make a bold statement..."
                disabled={status !== 'ready'}
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    if (text.trim()) {
                      onSubmit(text);
                      setText('');
                    }
                  }
                }}
                rows={1}
                style={{
                  minHeight: '52px',
                  maxHeight: '200px',
                }}
              />
              {text.trim() && status === 'ready' && (
                <div className="absolute right-3 bottom-2 text-xs text-muted-foreground/50">
                  Press Enter ↵
                </div>
              )}
            </div>
          </div>
          
          {stop && (status === 'streaming' || status === 'submitted') ? (
            <button
              className="px-5 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-destructive to-destructive/90 text-destructive-foreground rounded-full hover:shadow-lg transition-all font-semibold shadow-soft active:scale-95 whitespace-nowrap"
              type="button"
              onClick={stop}
              aria-label="Stop generating response"
            >
              <span className="hidden sm:inline">Stop</span>
              <span className="sm:hidden">⏹</span>
            </button>
          ) : (
            <button
              className="px-5 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-foreground to-foreground/90 text-background rounded-full hover:shadow-lg transition-all font-semibold shadow-soft disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 disabled:active:scale-100 whitespace-nowrap"
              type="submit"
              disabled={status !== 'ready' || !text.trim()}
              aria-label="Send message"
            >
              <span className="hidden sm:inline">Send</span>
              <span className="sm:hidden">↑</span>
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
