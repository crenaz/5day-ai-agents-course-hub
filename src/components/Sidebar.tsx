import React from 'react';
import {
  Compass,
  BarChart,
  BookOpen,
  Settings,
  Flame,
  HelpCircle,
  MessageSquare,
  Bookmark,
  Sparkles,
  Award,
} from 'lucide-react';
import { CourseNodeData, ProgressSummary } from '../types';

interface SidebarProps {
  activeView: 'canvas' | 'dashboard';
  setActiveView: (view: 'canvas' | 'dashboard') => void;
  nodes: CourseNodeData[];
  progress: ProgressSummary;
  setSelectedNode: (n: CourseNodeData) => void;
  onMarkMilestone: () => void;
}

export default function Sidebar({
  activeView,
  setActiveView,
  nodes,
  progress,
  setSelectedNode,
  onMarkMilestone,
}: SidebarProps) {
  const percent = Math.round((progress.completedNodes / progress.totalNodes) * 100);

  // Quick helper to jump directly to today's active lesson (the first one showing "in_progress")
  const jumpToActiveLesson = () => {
    const active = nodes.find((n) => n.status === 'in_progress');
    if (active) {
      setSelectedNode(active);
    }
  };

  return (
    <aside className="w-[300px] hidden lg:flex flex-col h-full bg-gray-50 dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 shrink-0 select-none p-5 text-gray-700 dark:text-gray-300 transition-colors duration-200">
      
      {/* Sleek Vibe Coding Status Header */}
      <div className="flex items-center justify-between items-center gap-2 mb-4 px-1">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]" />
        </div>
        <span className="text-[10px] font-bold tracking-widest text-primary dark:text-[#20BEFF] bg-primary/10 dark:bg-primary/20 px-2 py-0.5 rounded-full uppercase">
          VIBE CODING
        </span>
      </div>

      {/* Interactive Title / Learning Profile Card */}
      <div className="mb-6 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQWi2ZphHVL5dmSwo-usYFDOSwfKG_-dBgFo5D7Yo4LTc816YTHOUPYO7wgWE120aK7oHuLyZUt8wtMJhI2_INVt7XVu6bk_Eoq2c0Y9eu-w2ieAxWduLlGJq-Q_AIq0Pfnkd-PigYdzZ0uuzVlSJ-ycFX4dQFHg0uMlw73H_UyaH6iZtUgG66QSykZXr4CqvGnHGleS8mtCu1cT7DeHpjnUrUgBH74BO4JjmVIE6jpzWvz29iR9eWyID0eOBPayn9thehcWA7YHc"
              alt="Course Avatar"
              className="w-10 h-10 rounded-xl object-cover shadow-xs border border-gray-200"
            />
            <div className="absolute -bottom-1 -right-1 bg-google-green text-white p-0.5 rounded-full ring-2 ring-white text-[8px] font-bold">
              ✓
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
              Learning Path
            </h2>
            <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-tight">
              AI-Driven Engineering
            </p>
          </div>
        </div>

        {/* Total Progress Track Slider */}
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex justify-between items-center text-[11px] font-bold mb-1.5">
            <span className="text-gray-500 dark:text-gray-400">COURSE PATH PROGRESS</span>
            <span className="text-google-green font-bold flex items-center gap-0.5">
              <Sparkles className="w-3 h-3" />
              {percent}%
            </span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
            <div
              style={{ width: `${percent}%` }}
              className="bg-google-green h-full rounded-full transition-all duration-700"
            />
          </div>
        </div>

        {/* Daily Flame Streak Tracker */}
        <div className="mt-3 flex items-center justify-between bg-orange-50 dark:bg-orange-950/20 p-2.5 rounded-xl border border-orange-100 dark:border-orange-900/40">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-bounce" />
            <div className="text-left">
              <p className="text-[9px] font-bold text-orange-600 dark:text-orange-400 leading-none uppercase">
                Vibe Streak
              </p>
              <p className="text-xs font-bold text-orange-800 dark:text-orange-300">
                {progress.streakDays} Days Active
              </p>
            </div>
          </div>
          <div className="bg-orange-500 text-white rounded-lg px-2 py-0.5 text-[10px] font-black">
            🔥 HOT
          </div>
        </div>
      </div>

      {/* Main Navigation links */}
      <nav className="flex-1 space-y-1">
        <p className="px-2 text-[9px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">
          RESOURCES
        </p>

        <button
          onClick={() => {
            setActiveView('canvas');
            setSelectedNode(nodes.find((n) => n.id === 'day1') || nodes[0]);
          }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
            activeView === 'canvas'
              ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-400 border-l-4 border-primary'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          Modules Explorer map
        </button>

        <button
          onClick={() => setActiveView('dashboard')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
            activeView === 'dashboard'
              ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-400 border-l-4 border-primary'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <BarChart className="w-4 h-4" />
          Milestones Timeline
        </button>

        <button
          onClick={jumpToActiveLesson}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-google-yellow" />
          Active Lesson
        </button>

        {/* Legend Map Section */}
        <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800 select-none">
          <p className="px-2 text-[9px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2.5">
            LEGEND & LABELS
          </p>
          <div className="space-y-2 px-2">
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span>Livestream Hubs</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-google-red" />
              <span>Research Papers</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-google-yellow" />
              <span>Codelabs & Demos</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
              <span>GitHub Repositories</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-gray-500 dark:text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-google-green" />
              <span>Completed Assets</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Roadmap Milestone Quick Call */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 flex flex-col gap-2">
        <button
          onClick={onMarkMilestone}
          className="w-full py-2.5 text-xs font-bold text-white bg-primary hover:bg-primary/95 shadow-sm hover:shadow-primary/20 active:scale-95 transition-all rounded-xl cursor-pointer flex items-center justify-center gap-2"
        >
          <Award className="w-4 h-4" />
          Mark Day Milestone
        </button>

        {/* Help & Feedbacks */}
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <HelpCircle className="w-4 h-4" />
          Technical Help Desk
        </a>
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          Course Feedback
        </a>
      </div>
    </aside>
  );
}
