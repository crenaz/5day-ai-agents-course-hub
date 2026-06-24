import React from 'react';
import {
  Flame,
  Award,
  Clock,
  CheckCircle,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Terminal,
  Play,
  Github,
  MessageSquare,
  Lock,
} from 'lucide-react';
import { CourseNodeData, ProgressSummary, ResourceType } from '../types';

interface DashboardViewProps {
  nodes: CourseNodeData[];
  setSelectedNode: (node: CourseNodeData) => void;
  progress: ProgressSummary;
  searchQuery: string;
}

const getResourceIcon = (type: ResourceType) => {
  switch (type) {
    case 'podcast':
    case 'video':
      return <Play className="w-5 h-5 text-google-green" />;
    case 'whitepaper':
      return <BookOpen className="w-5 h-5 text-google-red" />;
    case 'codelab':
      return <Terminal className="w-5 h-5 text-google-yellow" />;
    case 'github':
      return <Github className="w-5 h-5 text-indigo-400" />;
    case 'discussion':
      return <MessageSquare className="w-5 h-5 text-primary" />;
    default:
      return <BookOpen className="w-5 h-5 text-gray-500" />;
  }
};

export default function DashboardView({
  nodes,
  setSelectedNode,
  progress,
  searchQuery,
}: DashboardViewProps) {
  const percent = Math.round((progress.completedNodes / progress.totalNodes) * 100);

  // Filter nodes according to search lookup query (exclude hub nodes since they represent day categories)
  const filteredAssets = nodes.filter(
    (n) =>
      n.type !== 'hub' &&
      (n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.type.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Find the first active node (status: in_progress) to highlight as the "Up Next"
  const upNextNode = nodes.find((n) => n.status === 'in_progress') || nodes[1];

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8 pb-16">
        
        {/* Course Journey Stats & Recommended Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Circular Journey Ring Stats Card */}
          <div className="lg:col-span-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 flex flex-col items-center justify-between min-h-[320px] shadow-xs select-none">
            <h3 className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest self-start">
              Overall Journey
            </h3>
            
            <div className="relative flex items-center justify-center my-4">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="66"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-gray-100 dark:text-gray-800"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="66"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="10"
                  strokeDasharray={414.7}
                  strokeDashoffset={414.7 - (percent / 100) * 414.7}
                  className="text-primary transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none">
                  {percent}%
                </span>
                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mt-1 uppercase">
                  {progress.completedNodes} / {progress.totalNodes} Assets
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full">
              <div className="p-3 bg-gray-50 dark:bg-gray-800/80 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
                <p className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase">
                  Hours Spent
                </p>
                <div className="flex items-center justify-center gap-1 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {progress.timeInvestedHours}h
                  </span>
                </div>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-gray-800/80 rounded-xl border border-gray-100 dark:border-gray-800 text-center">
                <p className="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase">
                  Flame Streak
                </p>
                <div className="flex items-center justify-center gap-1 mt-0.5">
                  <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {progress.streakDays} Days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Up Next Recommended Module Hero Banner Card */}
          <div className="lg:col-span-8 bg-gradient-to-br from-primary via-blue-600 to-indigo-700 text-white border-none rounded-2xl p-6 shadow-md flex flex-col justify-between relative overflow-hidden select-none">
            
            {/* Background floating abstract layout bubbles */}
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-12 -top-12 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 w-full">
              <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-extrabold uppercase tracking-widest inline-block mb-4 hover:bg-white/25 transition-colors cursor-default">
                RECOMMENDED NEXT MODULE
              </span>
              <h2 className="text-2xl font-black tracking-tight mb-2 max-w-xl">
                {upNextNode ? upNextNode.title : 'Day 1 Web Hub Workshop'}
              </h2>
              <p className="text-sm text-blue-100 max-w-lg mb-6 leading-relaxed">
                {upNextNode ? upNextNode.description : 'Dive straight into modular agent systems, connecting vector lists, live models, and search engines securely.'}
              </p>

              {/* Node Time Badge indicators */}
              <div className="flex flex-wrap gap-3 items-center mb-6">
                <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-xl border border-white/10 text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Est: {upNextNode ? upNextNode.estTime : '45 mins'}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-xl border border-white/10 text-xs font-semibold uppercase">
                  <span>Day {upNextNode ? upNextNode.day : '1'} Module</span>
                </div>
              </div>
            </div>

            {/* Launch Action */}
            <div className="flex justify-end relative z-10">
              <button
                onClick={() => setSelectedNode(upNextNode)}
                className="bg-white hover:bg-gray-150 text-primary font-bold text-xs px-6 py-3 rounded-xl transition-all active:scale-95 cursor-pointer shadow-md shadow-indigo-900/10 flex items-center gap-2 group border-none"
              >
                Launch Active Study
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Milestones Progress Row Timeline */}
        <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-xs select-none">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
              5-Days Milestones Checklist
            </h3>
            <span className="text-[10px] font-bold text-primary dark:text-blue-400 uppercase tracking-wider">
              Google & Kaggle Intensive Vibe
            </span>
          </div>

          <div className="overflow-x-auto custom-scrollbar pb-2">
            <div className="flex min-w-[700px] justify-between relative px-4">
              
              {/* Connected Line Background */}
              <div className="absolute top-8 left-12 right-12 h-1 bg-gray-100 dark:bg-gray-800 z-0 rounded-full" />

              {/* Day 1 Milestone */}
              <div className="flex flex-col items-center text-center w-24 relative z-10">
                <div className="w-16 h-16 rounded-full bg-google-green text-white flex items-center justify-center shadow-md ring-4 ring-white dark:ring-gray-900 cursor-pointer hover:scale-105 transition-transform">
                  <CheckCircle className="w-8 h-8 fill-emerald-600 border-none" />
                </div>
                <span className="font-bold text-xs text-gray-900 dark:text-gray-200 mt-2.5">Day 1</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5 leading-tight">
                  Single Agents
                </span>
              </div>

              {/* Day 2 Milestone */}
              <div className="flex flex-col items-center text-center w-24 relative z-10">
                <div className="w-16 h-16 rounded-full bg-google-green text-white flex items-center justify-center shadow-md ring-4 ring-white dark:ring-gray-900 cursor-pointer hover:scale-105 transition-transform">
                  <CheckCircle className="w-8 h-8 fill-emerald-600 border-none" />
                </div>
                <span className="font-bold text-xs text-gray-900 dark:text-gray-200 mt-2.5">Day 2</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5 leading-tight">
                  Swarm Chains
                </span>
              </div>

              {/* Day 3 Today Milestone (Active Neon Aura Glow) */}
              <div className="flex flex-col items-center text-center w-24 relative z-10">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform ring-4 ring-primary/20 scale-110 relative animate-pulse">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <span className="font-extrabold text-xs text-primary dark:text-blue-400 mt-3.5">Today</span>
                <span className="text-[10px] text-gray-800 dark:text-gray-300 font-bold mt-0.5 leading-tight">
                  RAG Grounding
                </span>
              </div>

              {/* Day 4 Milestone (Locked) */}
              <div className="flex flex-col items-center text-center w-24 relative z-10 opacity-50">
                <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 flex items-center justify-center ring-4 ring-white dark:ring-gray-900 cursor-not-allowed">
                  <Lock className="w-6 h-6" />
                </div>
                <span className="font-bold text-xs text-gray-400 dark:text-gray-500 mt-2.5">Day 4</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5 leading-tight">
                  Tuning & Injection
                </span>
              </div>

              {/* Day 5 Milestone (Locked) */}
              <div className="flex flex-col items-center text-center w-24 relative z-10 opacity-50">
                <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 flex items-center justify-center ring-4 ring-white dark:ring-gray-900 cursor-not-allowed">
                  <Lock className="w-6 h-6" />
                </div>
                <span className="font-bold text-xs text-gray-400 dark:text-gray-500 mt-2.5">Day 5</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5 leading-tight">
                  Benchmarking
                </span>
              </div>

              {/* Final Milestone Certificate */}
              <div className="flex flex-col items-center text-center w-24 relative z-10 opacity-50">
                <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 flex items-center justify-center ring-4 ring-white dark:ring-gray-900 cursor-not-allowed">
                  <Award className="w-6 h-6" />
                </div>
                <span className="font-bold text-xs text-gray-400 dark:text-gray-500 mt-2.5">Final</span>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-semibold mt-0.5 leading-tight">
                  Certificate
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* Recently Viewed Library Section */}
        <section className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
              Course Asset Library
            </h3>
            <p className="text-xs text-gray-500 font-semibold">
              Found {filteredAssets.length} assets mapped
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredAssets.map((node) => {
              const nodeCompleted = node.status === 'completed';
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-lg hover:border-primary/40 cursor-pointer group transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
                >
                  {/* Decorative Banner */}
                  <div className="h-28 bg-gray-100 dark:bg-gray-850 relative">
                    <img
                      src={node.imageUrl}
                      alt={node.title}
                      className="w-full h-full object-cover brightness-95 group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 flex items-center justify-center">
                      {nodeCompleted ? (
                        <div className="bg-google-green text-white p-1 rounded-full shadow-md">
                          <CheckCircle className="w-4 h-4 fill-emerald-600 border-none" />
                        </div>
                      ) : (
                        <span className="bg-black/60 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                          DAY {node.day}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        {getResourceIcon(node.type)}
                        <span className="text-[9px] font-extrabold uppercase text-gray-400 tracking-wider">
                          {node.type}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white group-hover:text-primary transition-colors leading-tight line-clamp-2">
                        {node.title}
                      </h4>
                    </div>

                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                      <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500">
                        {node.estTime}
                      </span>
                      <span className="text-[11px] font-bold text-primary group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                        Study <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {filteredAssets.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
              <p className="text-gray-400 font-semibold">No assets found matching "{searchQuery}"</p>
              <button
                onClick={() => setSelectedNode(nodes[1])}
                className="mt-4 bg-primary text-white text-xs px-4 py-2 rounded-xl border-none cursor-pointer hover:bg-primary/90"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        {/* Activity insights tracker footer */}
        <section className="bg-gray-100 dark:bg-gray-900/60 p-5 rounded-2xl border border-gray-200/50 dark:border-gray-800/60 flex flex-col md:flex-row items-center justify-between gap-4 select-none">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-primary/10 rounded-full text-primary shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">
                Vibe Coding Activity Insight
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Excellent! You're learning 20% faster than your weekly average. Solidify your streak with today's grounding codelabs!
              </p>
            </div>
          </div>
          <button className="text-xs font-bold bg-white dark:bg-gray-800 hover:bg-gray-100 text-gray-700 dark:text-gray-300 flex items-center justify-center p-3 rounded-xl border border-gray-200 dark:border-gray-700 select-none cursor-default shrink-0">
            Keep Vibe Active
          </button>
        </section>

      </div>
    </div>
  );
}
