import React from 'react';
import Markdown from 'react-markdown';
import {
  X,
  Clock,
  ExternalLink,
  Award,
  CheckCircle,
  TrendingUp,
  BookOpen,
  ArrowLeft,
  Terminal,
} from 'lucide-react';
import { CourseNodeData, RelatedResource } from '../types';
import { markdownMap } from '../data/daysData';

interface DetailPanelProps {
  node: CourseNodeData | null;
  onClose: () => void;
  onToggleComplete: (id: string) => void;
}

export default function DetailPanel({
  node,
  onClose,
  onToggleComplete,
}: DetailPanelProps) {
  if (!node) return null;

  const isCompleted = node.status === 'completed';
  const isLocked = node.status === 'locked';

  // Fetch compiled/raw markdown matching the node key
  const markdownContent = markdownMap[node.markdownKey] || markdownMap['generic'];

  return (
    <>
      {/* Semi-transparent backdrop to focus attention on small/medium screens */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40 lg:hidden animate-fade-in"
      />

      {/* Slide Drawer container */}
      <aside
        id="resource-details"
        className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out select-none"
      >
        {/* Panel Drawer Header */}
        <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-start justify-between bg-gray-50 dark:bg-gray-850">
          <div className="space-y-1 mt-1 text-left">
            <button
              onClick={onClose}
              className="group flex items-center gap-1 text-xs text-primary dark:text-blue-400 font-extrabold hover:underline mb-1 px-0 border-none bg-transparent cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              BACK TO ROADMAP
            </button>
            
            <span className="text-[10px] font-black px-2.5 py-0.5 bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-400 rounded-full inline-block uppercase tracking-widest">
              {node.category}
            </span>
            <h2 className="text-lg font-black tracking-tight text-gray-950 dark:text-white leading-snug">
              {node.title}
            </h2>
            
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md text-[10px] font-extrabold flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Est: {node.estTime}
              </span>
              <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md text-[10px] font-extrabold">
                Day {node.day} Course Module
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-all cursor-pointer border-none bg-transparent"
            title="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Scroll container */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar text-left select-text">
          {/* Dynamic Banner Header */}
          <div className="rounded-xl overflow-hidden shadow-xs border border-gray-150 dark:border-gray-800">
            <img
              src={node.imageUrl}
              alt={node.title}
              className="w-full h-44 object-cover brightness-95"
            />
          </div>

          {/* Render Markdown Content inside guidelines constraints */}
          <div className="text-sm leading-relaxed text-gray-700 dark:text-gray-300 space-y-4">
            <div className="markdown-body p-4 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800/50">
              <Markdown>{markdownContent}</Markdown>
            </div>
          </div>

          {/* Learning Objectives Checklists */}
          {node.objectives && node.objectives.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                Learning Objectives Checklist
              </h3>
              <ul className="space-y-2.5">
                {node.objectives.map((obj, index) => (
                  <li key={index} className="flex gap-2.5 text-xs font-semibold text-gray-700 dark:text-gray-300 items-start">
                    {isCompleted ? (
                      <CheckCircle className="w-4 h-4 text-google-green shrink-0 mt-0.5" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-gray-300 dark:border-gray-700 shrink-0 mt-0.5 bg-white dark:bg-gray-800" />
                    )}
                    <span className={isCompleted ? 'text-gray-400 dark:text-gray-500 line-through font-medium' : ''}>
                      {obj}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Connected/Related Course Materials links */}
          {node.relatedResources && node.relatedResources.length > 0 && (
            <div className="p-4 bg-gray-50 dark:bg-gray-950 rounded-xl border border-gray-150 dark:border-gray-800/80">
              <div className="flex items-center gap-2 mb-3 text-secondary-container-dark dark:text-blue-400 font-extrabold">
                <Award className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-widest">
                  Related Course Assets
                </span>
              </div>
              <div className="space-y-2">
                {node.relatedResources.map((res, index) => (
                  <a
                    key={index}
                    href={res.url}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex justify-between items-center p-2.5 bg-white dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-xs font-bold text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-800 hover:border-primary transition-all duration-200"
                  >
                    <span className="line-clamp-1">{res.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Floating Actions Drawer Footer */}
        <div className="p-5 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-850 flex flex-col gap-3">
          {/* Main platform link to slide to asset */}
          <a
            href={node.externalUrl || 'https://codelabs.developers.google.com/getting-started-google-antigravity'}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full text-center py-3 text-xs font-black text-white bg-primary hover:bg-primary/95 shadow-md shadow-primary/25 rounded-xl cursor-pointer duration-200 flex items-center justify-center gap-2"
          >
            Open Original Resource
            <ExternalLink className="w-4 h-4" />
          </a>

          {/* Mark completed checkbox toggler */}
          <button
            onClick={() => onToggleComplete(node.id)}
            disabled={isLocked}
            className={`w-full py-3 text-xs font-black rounded-xl cursor-pointer duration-250 flex items-center justify-center gap-2 border-2 ${
              isLocked
                ? 'bg-gray-100 border-gray-100 text-gray-400 cursor-not-allowed'
                : isCompleted
                ? 'bg-transparent border-google-green text-google-green hover:bg-google-green/10'
                : 'bg-transparent border-primary hover:bg-primary/10 text-primary'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle className="w-4 h-4 fill-emerald-100 dark:fill-emerald-950/20" />
                Marked as Completed! (Undo)
              </>
            ) : (
              <>
                <Award className="w-4 h-4" />
                {isLocked ? 'This Day is Locked' : 'Mark as Completed'}
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
