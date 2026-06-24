export type ResourceType =
  | 'podcast'
  | 'livestream'
  | 'whitepaper'
  | 'codelab'
  | 'github'
  | 'discussion'
  | 'video'
  | 'hub';

export type ResourceStatus = 'locked' | 'not_started' | 'in_progress' | 'completed';

export interface RelatedResource {
  title: string;
  url: string;
}

export interface CourseNodeData {
  id: string; // Day ID or Node ID (e.g. 'day0', 'alphaevolve')
  title: string;
  type: ResourceType;
  status: ResourceStatus;
  description: string;
  category: string; // e.g., 'LEARNING PATHWAY', 'RESEARCH PAPER', 'CODELAB', etc.
  estTime: string; // Estimated time (e.g. '20 mins', '1.5 hours')
  day: number; // Day 0 to Day 5
  objectives: string[];
  relatedResources: RelatedResource[];
  imageUrl: string;
  markdownKey: string; // Key to retrieve markdown file
  externalUrl?: string; // Standard link to asset
}

export interface ProgressSummary {
  totalNodes: number;
  completedNodes: number;
  timeInvestedHours: number;
  streakDays: number;
}
