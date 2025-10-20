import { useState } from 'react';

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

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (text.trim() === '') return;
        onSubmit(text);
        setText('');
      }}
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg"
    >
      <div className="max-w-3xl mx-auto p-4">
        <div className="flex gap-2 items-center">
          <input
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            placeholder="Make a statement to be challenged..."
            disabled={status !== 'ready'}
            value={text}
            onChange={e => setText(e.target.value)}
          />
          {stop && (status === 'streaming' || status === 'submitted') && (
            <button
              className="px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
              type="button"
              onClick={stop}
            >
              Stop
            </button>
          )}
          {status === 'ready' && text.trim() && (
            <button
              className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              type="submit"
            >
              Send
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
