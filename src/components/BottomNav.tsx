import React from 'react';
import { Compass, BarChart, Sparkles } from 'lucide-react';

interface BottomNavProps {
  activeView: 'canvas' | 'dashboard';
  setActiveView: (view: 'canvas' | 'dashboard') => void;
  onJumpToActive: () => void;
}

export default function BottomNav({
  activeView,
  setActiveView,
  onJumpToActive,
}: BottomNavProps) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex items-center justify-around z-40 px-4 transition-colors duration-200 select-none shadow-lg">
      
      {/* Canvas view link */}
      <button
        onClick={() => setActiveView('canvas')}
        className={`flex flex-col items-center justify-center h-full w-20 cursor-pointer border-none bg-transparent transition-colors ${
          activeView === 'canvas'
            ? 'text-primary dark:text-blue-400 font-extrabold'
            : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'
        }`}
      >
        <Compass className={`w-5.5 h-5.5 ${activeView === 'canvas' ? 'scale-110' : ''}`} />
        <span className="text-[10px] tracking-tight mt-1 font-medium">Explore Map</span>
      </button>

      {/* Jump to active shortcut button */}
      <button
        onClick={onJumpToActive}
        className="flex flex-col items-center justify-center -mt-6 bg-gradient-to-tr from-primary to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-full w-14 h-14 shadow-lg shadow-primary/30 shrink-0 cursor-pointer border-none"
        title="Jump to current active lesson"
      >
        <Sparkles className="w-5 h-5 animate-pulse" />
      </button>

      {/* Stats timeline link */}
      <button
        onClick={() => setActiveView('dashboard')}
        className={`flex flex-col items-center justify-center h-full w-20 cursor-pointer border-none bg-transparent transition-colors ${
          activeView === 'dashboard'
            ? 'text-primary dark:text-blue-400 font-extrabold'
            : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'
        }`}
      >
        <BarChart className={`w-5.5 h-5.5 ${activeView === 'dashboard' ? 'scale-110' : ''}`} />
        <span className="text-[10px] tracking-tight mt-1 font-medium">Dashboard</span>
      </button>

    </nav>
  );
}
