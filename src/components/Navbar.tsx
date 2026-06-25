import React from 'react';
import { Sun, Moon, Search, Compass, BarChart, GraduationCap, Github } from 'lucide-react';

interface NavbarProps {
  currentTheme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  activeView: 'canvas' | 'dashboard';
  setActiveView: (view: 'canvas' | 'dashboard') => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  completedCount: number;
  totalCount: number;
}

export default function Navbar({
  currentTheme,
  setTheme,
  activeView,
  setActiveView,
  searchQuery,
  setSearchQuery,
  completedCount,
  totalCount,
}: NavbarProps) {
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <header className="h-[72px] flex items-center justify-between px-6 border-b z-30 shrink-0 select-none transition-colors duration-200
      bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      
      {/* Brand & Platform */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-primary text-white shadow-sm shadow-primary/25 cursor-pointer hover:rotate-6 transition-transform">
          <GraduationCap className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-gray-950 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent italic leading-tight">
            5-Days of AI Agents
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-wider text-primary dark:text-blue-400">
            Intensive Course Hub
          </p>
        </div>
      </div>

      {/* Center Tabs for Desktop View Navigation */}
      <nav className="hidden md:flex items-center gap-1 bg-gray-50 dark:bg-gray-800/60 p-1 rounded-xl">
        <button
          onClick={() => setActiveView('canvas')}
          className={`px-4 py-2 font-semibold text-sm rounded-lg flex items-center gap-2 transition-all cursor-pointer ${
            activeView === 'canvas'
              ? 'bg-white dark:bg-gray-700 text-primary dark:text-white shadow-xs'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          Explorer Canvas
        </button>

        <button
          onClick={() => setActiveView('dashboard')}
          className={`px-4 py-2 font-semibold text-sm rounded-lg flex items-center gap-2 transition-all cursor-pointer ${
            activeView === 'dashboard'
              ? 'bg-white dark:bg-gray-700 text-primary dark:text-white shadow-xs'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <BarChart className="w-4 h-4" />
          Timeline Dashboard
        </button>
      </nav>

      {/* Right Search, Progress & Theme Toggles */}
      <div className="flex items-center gap-4">
        {/* Dynamic Search */}
        <div className="relative hidden lg:block">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search assets (e.g. codelab, paper)..."
            className="w-64 pl-10 pr-4 py-2 text-xs font-medium rounded-full border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary/40 bg-gray-50 dark:bg-gray-800 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200"
          />
          <Search className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        {/* Circular Progress Badge */}
        <div className="hidden sm:flex items-center gap-2 bg-gray-50 dark:bg-gray-800 p-2 rounded-lg border border-gray-100 dark:border-gray-800">
          <div className="relative w-8 h-8">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="16"
                cy="16"
                r="12"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-gray-200 dark:text-gray-700"
              />
              <circle
                cx="16"
                cy="16"
                r="12"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={75.4}
                strokeDashoffset={75.4 - (percent / 100) * 75.4}
                className="text-google-green transition-all duration-500"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-gray-700 dark:text-gray-300">
              {percent}%
            </span>
          </div>
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Course Progress
            </p>
            <p className="text-xs font-bold text-gray-700 dark:text-gray-300 leading-none">
              {completedCount} / {totalCount} completed
            </p>
          </div>
        </div>

        {/* GitHub Shortcut */}
        <a
          href="https://github.com/crenaz/5day-ai-agents-course-hub"
          target="_blank"
          referrerPolicy="no-referrer"
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-300 transition-colors"
          title="5 Day AI Agents Course Hub Repository"
        >
          <Github className="w-5 h-5" />
        </a>

        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(currentTheme === 'dark' ? 'light' : 'dark')}
          className="p-2 justify-center items-center rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
          title={currentTheme === 'light' ? 'Enable Dark Mode' : 'Enable Light Mode'}
        >
          {currentTheme === 'light' ? (
            <Sun className="w-5 h-5 text-google-yellow fill-google-yellow" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </header>
  );
}
