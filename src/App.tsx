import React, { useState, useEffect } from 'react';
import {
  COURSE_NODES,
  INITIAL_PROGRESS,
  INITIAL_FLOW_NODES,
  INITIAL_FLOW_EDGES,
} from './data/daysData';
import { CourseNodeData, ProgressSummary } from './types';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import RoadmapCanvas from './components/RoadmapCanvas';
import DashboardView from './components/DashboardView';
import DetailPanel from './components/DetailPanel';
import BottomNav from './components/BottomNav';

import { Sparkles, Award, Star, BookOpen, Check } from 'lucide-react';

export default function App() {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const local = localStorage.getItem('agentic-vibe-theme');
    return local === 'dark' ? 'dark' : 'light';
  });

  // Current view state
  const [activeView, setActiveView] = useState<'canvas' | 'dashboard'>('canvas');

  // Search filter query string
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Course dataset nodes list
  const [nodesData, setNodesData] = useState<CourseNodeData[]>(() => {
    const saved = localStorage.getItem('agentic-vibe-nodes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved nodes', e);
      }
    }
    return COURSE_NODES;
  });

  // Currently focused selection for detailing
  const [selectedNode, setSelectedNode] = useState<CourseNodeData | null>(null);

  // Success Celebration banner model
  const [celebration, setCelebration] = useState<{
    show: boolean;
    title: string;
    text: string;
  }>({
    show: false,
    title: '',
    text: '',
  });

  // Hot Streak & Progress Tracker parameters
  const progress: ProgressSummary = React.useMemo(() => {
    const completed = nodesData.filter((n) => n.status === 'completed').length;
    return {
      totalNodes: nodesData.length,
      completedNodes: completed,
      timeInvestedHours: 14.2 + completed * 0.5, // Simulate time addition dynamically
      streakDays: 8 + (completed > 4 ? Math.floor(completed / 2) : 0), // Streak grows slightly with completions
    };
  }, [nodesData]);

  // Synchronize CSS class modifiers with current theme state changes
  useEffect(() => {
    localStorage.setItem('agentic-vibe-theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Save states to standard client storage
  useEffect(() => {
    localStorage.setItem('agentic-vibe-nodes', JSON.stringify(nodesData));
  }, [nodesData]);

  // Flip Completion Status of specific elements
  const toggleComplete = (id: string) => {
    setNodesData((prevNodes) => {
      const updated = prevNodes.map((node) => {
        if (node.id === id) {
          const nextStatus: CourseNodeData['status'] = node.status === 'completed' ? 'in_progress' : 'completed';
          
          // Trigger a beautiful notification overlay celebration if they successfully marked completed
          if (nextStatus === 'completed') {
            setCelebration({
              show: true,
              title: `🎉 Course Asset Completed!`,
              text: `You have successfully studied "${node.title}"! Tracking metrics have been recorded onto your timeline progress logs.`,
            });
            setTimeout(() => {
              setCelebration((prev) => ({ ...prev, show: false }));
            }, 5000);
          }

          const newNode: CourseNodeData = { ...node, status: nextStatus };
          
          // Keep our focus drawer state synchronized immediately
          if (selectedNode && selectedNode.id === id) {
            setSelectedNode(newNode);
          }
          return newNode;
        }
        return node;
      });

      return updated;
    });
  };

  // Trigger quick Jump to currently active learning resource from bottom navigation
  const jumpToActive = () => {
    const currentActive = nodesData.find((n) => n.status === 'in_progress') || nodesData[1];
    if (currentActive) {
      setSelectedNode(currentActive);
      setActiveView('canvas');
    }
  };

  // Group node completions to trigger Day-level milestone celebrations the Kaggle way!
  const markMilestone = () => {
    // Collect progress state per day
    const completedDays = [0, 1, 2, 3, 4, 5].filter((d) => {
      const dayNodes = nodesData.filter((n) => n.day === d);
      return dayNodes.length > 0 && dayNodes.every((n) => n.status === 'completed');
    });

    if (completedDays.length === 6) {
      setCelebration({
        show: true,
        title: '🏆 Master Certification Completed! 🏆',
        text: 'Absolute legend! You have coded all labs, read all research whitepapers, and verified your vibe credentials across all 5 days of AI Agents.',
      });
    } else {
      setCelebration({
        show: true,
        title: '⭐ Day Milestone Checked ⭐',
        text: `Your current progress: ${progress.completedNodes} of ${progress.totalNodes} assignments finished. Complete Day-level connections to unlock subsequent branches locked on the canvas.`,
      });
    }

    setTimeout(() => {
      setCelebration((prev) => ({ ...prev, show: false }));
    }, 6000);
  };

  // Sync React Flow dataset formatting state
  const currentNodesFlow = React.useMemo(() => {
    return INITIAL_FLOW_NODES.map((fNode) => {
      const freshData = nodesData.find((n) => n.id === fNode.id);
      return {
        ...fNode,
        data: {
          ...fNode.data,
          data: freshData, // Feed fresh data to custom React Flow Nodes
        },
      };
    });
  }, [nodesData]);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-white dark:bg-gray-950 font-sans transition-colors duration-200">
      
      {/* Platform Header Navigation */}
      <Navbar
        currentTheme={theme}
        setTheme={setTheme}
        activeView={activeView}
        setActiveView={setActiveView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        completedCount={progress.completedNodes}
        totalCount={progress.totalNodes}
      />

      <div className="flex-1 flex overflow-hidden relative">
        {/* Statistics & Indexing Sidebar */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          nodes={nodesData}
          progress={progress}
          setSelectedNode={setSelectedNode}
          onMarkMilestone={markMilestone}
        />

        {/* Celebratory Milestone Celebration Banner Overlay */}
        {celebration.show && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4 animate-bounce">
            <div className="bg-gradient-to-r from-emerald-500 via-teal-600 to-primary text-white p-4.5 rounded-2xl shadow-xl flex items-start gap-3.5 border border-emerald-400">
              <div className="p-2 bg-white/20 rounded-xl">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div className="text-left flex-1">
                <h4 className="font-extrabold text-sm">{celebration.title}</h4>
                <p className="text-xs text-emerald-50 mt-0.5 leading-relaxed">
                  {celebration.text}
                </p>
              </div>
              <button
                onClick={() => setCelebration((prev) => ({ ...prev, show: false }))}
                className="text-white/60 hover:text-white text-xs font-black cursor-pointer bg-transparent border-none p-1"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Content Shell Workspace */}
        <main className="flex-1 h-full overflow-hidden flex flex-col relative" id="main-canvas-workspace">
          
          {/* Active View Router Switcher */}
          {activeView === 'canvas' ? (
            <RoadmapCanvas
              initialNodes={currentNodesFlow}
              initialEdges={INITIAL_FLOW_EDGES}
              onSelectNode={setSelectedNode}
              selectedNode={selectedNode}
              currentTheme={theme}
            />
          ) : (
            <DashboardView
              nodes={nodesData}
              setSelectedNode={setSelectedNode}
              progress={progress}
              searchQuery={searchQuery}
            />
          )}

          {/* Sliding Right-side resources Panel Sheet */}
          {selectedNode && (
            <DetailPanel
              node={selectedNode}
              onClose={() => setSelectedNode(null)}
              onToggleComplete={toggleComplete}
            />
          )}
        </main>
      </div>

      {/* Touch Navigation bar for Mobile screen sizes */}
      <BottomNav
        activeView={activeView}
        setActiveView={setActiveView}
        onJumpToActive={jumpToActive}
      />
    </div>
  );
}
