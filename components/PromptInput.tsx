
import React, { useState, useRef, useEffect } from 'react';
import HistoryIcon from './icons/HistoryIcon';

interface PromptInputProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  isLoading: boolean;
  promptHistory: string[];
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, onPromptChange, isLoading, promptHistory }) => {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const historyRef = useRef<HTMLDivElement>(null);

  // Effect to close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (historyRef.current && !historyRef.current.contains(event.target as Node)) {
        setIsHistoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleHistorySelect = (selectedPrompt: string) => {
    onPromptChange(selectedPrompt);
    setIsHistoryOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300">
          Your Prompt
        </label>
        {promptHistory.length > 0 && (
            <div className="relative" ref={historyRef}>
                <button
                    onClick={() => setIsHistoryOpen(prev => !prev)}
                    className="flex items-center text-sm text-gray-400 hover:text-white transition-colors"
                    aria-label="Prompt history"
                >
                    <HistoryIcon className="w-4 h-4 mr-1" />
                    History
                </button>
                {isHistoryOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-gray-700 border border-gray-600 rounded-md shadow-lg z-20">
                        <ul className="max-h-60 overflow-y-auto py-1">
                            {promptHistory.map((p, index) => (
                                <li
                                    key={index}
                                    onClick={() => handleHistorySelect(p)}
                                    className="px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 cursor-pointer truncate"
                                    title={p}
                                >
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        )}
      </div>
      <textarea
        id="prompt"
        name="prompt"
        rows={4}
        className="block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-white transition-colors"
        placeholder="e.g., 'Add a retro filter' or 'A futuristic city skyline at dusk'"
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        disabled={isLoading}
      />
    </div>
  );
};

export default PromptInput;
