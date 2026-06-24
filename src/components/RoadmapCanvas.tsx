import React, { useMemo, useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  NodeProps,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import {
  BookOpen,
  Terminal,
  Play,
  Github,
  MessageSquare,
  Lock,
  CheckCircle,
  Clock,
  ExternalLink,
} from 'lucide-react';

import { CourseNodeData, ResourceType } from '../types';

// Custom Node Icon Mapper
const getResourceIcon = (type: ResourceType) => {
  switch (type) {
    case 'podcast':
    case 'video':
      return <Play className="w-4 h-4 text-google-green" />;
    case 'whitepaper':
      return <BookOpen className="w-4 h-4 text-google-red" />;
    case 'codelab':
      return <Terminal className="w-4 h-4 text-google-yellow" />;
    case 'github':
      return <Github className="w-4 h-4 text-secondary-container" />;
    case 'discussion':
      return <MessageSquare className="w-4 h-4 text-primary" />;
    case 'hub':
      return <Play className="w-4 h-4 text-white animate-pulse" />;
    default:
      return <BookOpen className="w-4 h-4 text-gray-500" />;
  }
};

// Custom Node component for React Flow
const CustomCourseNode = ({ data, selected }: NodeProps) => {
  const nodeData = data.data as CourseNodeData;
  if (!nodeData) return null;

  const isCompleted = nodeData.status === 'completed';
  const isInProgress = nodeData.status === 'in_progress';
  const isLocked = nodeData.status === 'locked';

  // Determine styles
  let borderStyle = 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900';
  let badgeStyle = 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';

  if (isCompleted) {
    borderStyle = 'border-google-green bg-emerald-50/20 dark:bg-emerald-950/10 dark:border-emerald-600';
    badgeStyle = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400';
  } else if (isInProgress) {
    borderStyle = 'border-primary shadow-md shadow-primary/10 bg-blue-50/10 dark:bg-blue-950/10 dark:border-blue-500 ring-2 ring-primary/20';
    badgeStyle = 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
  } else if (isLocked) {
    borderStyle = 'border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/50 opacity-60';
    badgeStyle = 'bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500';
  }

  // Active hover glow
  const selectedStyle = selected ? 'ring-4 ring-primary/40 dark:ring-primary/60 scale-102 shadow-lg' : '';

  return (
    <div className={`p-4 rounded-2xl border-2 transition-all duration-300 w-64 ${borderStyle} ${selectedStyle} text-left select-none relative`}>
      {/* Handles for connections */}
      <Handle type="target" position={Position.Left} className="w-2.5 h-2.5 bg-gray-400 dark:bg-gray-500 border-none" />
      <Handle type="source" position={Position.Right} className="w-2.5 h-2.5 bg-gray-400 dark:bg-gray-500 border-none" />

      {/* Node Header */}
      <div className="flex justify-between items-start mb-2">
        {/* Category tag */}
        <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider ${badgeStyle}`}>
          {nodeData.category}
        </span>

        {/* Status Indicator */}
        <div className="flex items-center gap-1">
          {isCompleted && (
            <CheckCircle className="w-4 h-4 text-google-green fill-emerald-100 dark:fill-emerald-950/50" />
          )}
          {isInProgress && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          )}
          {isLocked && <Lock className="w-3.5 h-3.5 text-gray-400 dark:text-gray-600" />}
        </div>
      </div>

      {/* Type badge descriptor & Title */}
      <div className="flex items-center gap-2 mb-1.5">
        <div className={`p-1.5 rounded-lg flex items-center justify-center ${
          nodeData.type === 'hub' ? 'bg-primary' : 'bg-gray-100 dark:bg-gray-800'
        }`}>
          {getResourceIcon(nodeData.type)}
        </div>
        <h3 className="font-bold text-xs text-gray-900 dark:text-white leading-snug line-clamp-1">
          {nodeData.title}
        </h3>
      </div>

      {/* Metadata Indicators for course */}
      <div className="flex items-center gap-3 text-[10px] text-gray-500 dark:text-gray-400 mt-2 font-semibold">
        <span className="flex items-center gap-1 shrink-0">
          <Clock className="w-3 h-3 text-gray-400" />
          {nodeData.estTime}
        </span>
        <span className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-sm">
          Day {nodeData.day}
        </span>
      </div>

      {/* Progress slider bar inside node container if in progress */}
      {isInProgress && (
        <div className="mt-3">
          <div className="w-full bg-gray-200 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full w-[45%] animate-pulse" />
          </div>
        </div>
      )}
    </div>
  );
};

interface RoadmapCanvasProps {
  initialNodes: any[];
  initialEdges: any[];
  onSelectNode: (node: CourseNodeData) => void;
  selectedNode: CourseNodeData | null;
  currentTheme: 'light' | 'dark';
}

export default function RoadmapCanvas({
  initialNodes,
  initialEdges,
  onSelectNode,
  selectedNode,
  currentTheme,
}: RoadmapCanvasProps) {
  // Bind custom node components mapping
  const nodeTypes = useMemo(() => ({
    customCourseNode: CustomCourseNode,
  }), []);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Keep focus states synchronized of nodes matching active selected item
  useEffect(() => {
    if (selectedNode) {
      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          selected: node.id === selectedNode.id,
        }))
      );
    }
  }, [selectedNode, setNodes]);

  // Handle flow clicking
  const onNodeClick = (_event: React.MouseEvent, node: any) => {
    const originalData = node.data as CourseNodeData;
    if (originalData) {
      onSelectNode(originalData);
    }
  };

  return (
    <div className="w-full h-full relative" id="react-flow-workspace">
      
      {/* React Flow View Container */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.16 }}
        minZoom={0.2}
        maxZoom={1.5}
        className="transition-colors duration-200"
      >
        {/* Subtle decorative dot grids */}
        <Background
          color={currentTheme === 'light' ? '#cbd5e1' : '#334155'}
          gap={24}
          size={1}
        />

        {/* Drag Map Viewer */}
        <MiniMap
          style={{ height: 110, width: 170, bottom: 24, left: 24 }}
          zoomable
          pannable
          className="border border-gray-200 dark:border-gray-800 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md hidden sm:block shadow-sm"
          nodeColor={(node: any) => {
            const nd = node.data as CourseNodeData;
            if (!nd) return '#ccc';
            if (nd.status === 'completed') return '#34A853';
            if (nd.status === 'in_progress') return '#4285F4';
            return '#cbd5e1';
          }}
        />

        {/* Controls widget panel for layout precision */}
        <Controls
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-1 shadow-md flex gap-0.5"
          showInteractive={false}
          position="bottom-left"
          style={{ bottom: 154, left: 24 }}
        />
      </ReactFlow>

      {/* Float overlay indicating roadmap hints */}
      <div className="absolute top-4 left-4 bg-white/80 dark:bg-gray-950/80 border border-gray-200/60 dark:border-gray-800/60 backdrop-blur-md rounded-xl p-3 max-w-[260px] pointer-events-none select-none z-10 leading-relaxed shadow-xs text-xs">
        <p className="font-bold text-gray-800 dark:text-gray-100">
          📍 Roadmap Navigator
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-[11px] mt-1">
          Click nodes to study whitepapers, codelabs, or stream recordings. Drag or scroll to explore the connected curriculum.
        </p>
      </div>
    </div>
  );
}
