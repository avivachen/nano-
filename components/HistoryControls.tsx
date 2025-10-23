
import React from 'react';
import UndoIcon from './icons/UndoIcon';
import RedoIcon from './icons/RedoIcon';

interface HistoryControlsProps {
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const HistoryControls: React.FC<HistoryControlsProps> = ({ onUndo, onRedo, canUndo, canRedo }) => {
  const buttonClass = "flex items-center justify-center px-4 py-2 bg-gray-700 text-gray-300 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:enabled:bg-gray-600";

  return (
    <div className="w-full flex justify-center space-x-4">
      <button onClick={onUndo} disabled={!canUndo} className={buttonClass} aria-label="Undo">
        <UndoIcon className="w-5 h-5 mr-2" />
        <span>Undo</span>
      </button>
      <button onClick={onRedo} disabled={!canRedo} className={buttonClass} aria-label="Redo">
        <RedoIcon className="w-5 h-5 mr-2" />
        <span>Redo</span>
      </button>
    </div>
  );
};

export default HistoryControls;
