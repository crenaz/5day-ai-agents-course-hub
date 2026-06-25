// Markdown raw contents
import day0Raw from './markdown/day0.md?raw';
import day1Raw from './markdown/day1.md?raw';
import alphaevolveRaw from './markdown/alphaevolve.md?raw';
import adkRaw from './markdown/adk.md?raw';
import genericRaw from './markdown/generic.md?raw';

import { CourseNodeData, ProgressSummary } from '../types';

export const markdownMap: Record<string, string> = {
  day0: day0Raw,
  day1: day1Raw,
  alphaevolve: alphaevolveRaw,
  adk: adkRaw,
  generic: genericRaw,
};

export const INITIAL_PROGRESS: ProgressSummary = {
  totalNodes: 16,
  completedNodes: 4, // 25% progress to start
  timeInvestedHours: 14.2,
  streakDays: 8,
};

export const COURSE_NODES: CourseNodeData[] = [
  // Day 0
  {
    id: 'day0',
    title: 'Day 0: Getting Started',
    type: 'codelab',
    status: 'completed',
    category: 'GETTING STARTED',
    description: 'Establish prerequisites, download necessary SDKs, and verify connection to Google Gemini API.',
    estTime: '55 mins',
    day: 0,
    objectives: [
      'Download, Installing and configuring Antigravity',
      'Exploring key concepts of Antigravity like working with Agents, Workspaces and more',
      'Customizing Antigravity via various settings and as per your preferences'
    ],
    relatedResources: [
      { title: 'Day 0 - Troubleshooting and FAQs', url: 'https://www.kaggle.com/code/kaggle5daysofai/day-0-troubleshooting-and-faqs' },
      { title: 'Getting Started with Google Antigravity', url: 'https://codelabs.developers.google.com/getting-started-google-antigravity#0' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQWi2ZphHVL5dmSwo-usYFDOSwfKG_-dBgFo5D7Yo4LTc816YTHOUPYO7wgWE120aK7oHuLyZUt8wtMJhI2_INVt7XVu6bk_Eoq2c0Y9eu-w2ieAxWduLlGJq-Q_AIq0Pfnkd-PigYdzZ0uuzVlSJ-ycFX4dQFHg0uMlw73H_UyaH6iZtUgG66QSykZXr4CqvGnHGleS8mtCu1cT7DeHpjnUrUgBH74BO4JjmVIE6jpzWvz29iR9eWyID0eOBPayn9thehcWA7YHc',
    markdownKey: 'day0'
  },
  // Day 1
  {
    id: 'day1',
    title: 'Day 1: Building Scalable Agentic Workflows',
    type: 'hub',
    status: 'in_progress',
    category: 'LIVESTREAM HUB',
    description: 'Learn the core architecture of robust agentic loops, state persistencies, and function calling tools.',
    estTime: '1.5 hours',
    day: 1,
    objectives: [
      'Understand how LLMs make autonomous tool calculations',
      'Implement context summaries and memory buffers',
      'Examine self-correction techniques for JSON parsing exceptions'
    ],
    relatedResources: [
      { title: 'YouTube Livestream Link', url: 'https://youtube.com' },
      { title: 'Day 1 Community Slack', url: 'https://kaggle.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEUE83Vobv1cs2Thoi9uvCSgo2gR7RLruRDF927MqQAr27-u2uJmv2tzKrCitSzNBwItQOq4INxvECxYzis6xkdVXM0lSNUAIyIbr6fKz4aiztds3zJKgGubGZdHrASBVoVXI2gJGkKxKInLrm9YY0kpK9XYO8FdBp3NeOG7GwdkmgkYo9ORNST0jmrP7XS0xrkJ1xEnXwcN3N_02PkkE1u81627fPuXSUJY47crJGPejX-yRolp0I2Tw6RCxyupl_tVjFWn7KJaw',
    markdownKey: 'day1'
  },
  {
    id: 'alphaevolve',
    title: 'AlphaEvolve Research Paper',
    type: 'whitepaper',
    status: 'completed',
    category: 'RESEARCH PAPER',
    description: 'Academic overview of self-improving prompt nodes applying genetic iteration loops under test runners.',
    estTime: '20 mins',
    day: 1,
    objectives: [
      'Comprehend prompt nesting paradigms',
      'Explain fitness evaluation formulas inside compiler runners',
      'List limitations of continuous self-correction'
    ],
    relatedResources: [
      { title: 'Download PDF', url: 'https://arxiv.org' },
      { title: 'Prompt Optimization Workshop', url: 'https://github.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuPgIHawwJmhNaeVZNGzBj-lgs0Hjd8Q2_26QBnVYoVz29ciLDW6-iBaxvYle7HBmQdAyNIhDECVL_TfPPxSzVRJkMIKCNyh_JIAwyLx7_z9TKRaebWgo9G1uNQCFQMGJooJ_XQr7Vuk7_UfuYZbWKx1K5yW0WK-IglQJ0ODbmRaNlA29-BbwTKLRNmSVes5oU4kWoy73bgiB2DSm0X1jLYGFnU9_DprR8GQhS8HdCDO9pvd0lryAk8pN8UJNOgL7PPLplpWlezV0',
    markdownKey: 'alphaevolve'
  },
  {
    id: 'adk',
    title: 'ADK Walkthrough Guide',
    type: 'codelab',
    status: 'in_progress',
    category: 'CODELAB WALKTHROUGH',
    description: 'Use the official Google Agent Development Kit to execute structured, secure tool integrations.',
    estTime: '45 mins',
    day: 1,
    objectives: [
      'Setup Node schemas with ADK TypeScript wrapper',
      'Build automated error fallback structures',
      'Register tools and execute self-correcting logic scripts'
    ],
    relatedResources: [
      { title: 'ADK Codelab Code sandbox', url: 'https://stackblitz.com' },
      { title: 'NPM Library docs', url: 'https://npmjs.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4bPsukr2QFxWgQ_xevnEjwU4QeXVkUYmgewemQnfj0ZjA3W5IDAD_XNqijhG3OmD7m19vEFCxPN1VlYklfeDtt2vx2YpqJ6cDVSI7HSLw31tM8OHYgZF5SnAklFKf6tbYxQEbdG1CjGQLVTzXUWrKqt9BToPABksq55r9Mf8Y7a6k5wc956PC7rSpSHlWKzD20I7gQH2n7DrLqeIWd_m3VJDIwI0xbIhsQZC4sdVhx_qJ2na-nj68eOfYjB7uz6B5GlA0akg_bYY',
    markdownKey: 'adk'
  },
  {
    id: 'gskills',
    title: 'Google AI Skills Library',
    type: 'github',
    status: 'not_started',
    category: 'GITHUB REPOSITORY',
    description: 'Full code repository comprising curated tools for files, calculations, APIs, and Web search proxies.',
    estTime: '15 mins',
    day: 1,
    objectives: [
      'Inspect curated helper functions',
      'Implement weather and web search APIs locally',
      'Re-use predefined types'
    ],
    relatedResources: [
      { title: 'Google AI Skills Repo', url: 'https://github.com/google/ai-skills' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvf6oWTBnXYtoS6ggUdv77SIgfHYMXlydt1MACMdm_vZBLoQCyL25WqgyNgwpyPXdJ294ufl--ovno9HB-aOncwzGNd8mmC9W93rq8q0AJICSUxUgIpf8xNiDQJzldo2m_Cp1DGShqeoc4LZzdD6gN7ClzdQfkeGE0A-ln0ewpW43KFRSdwf2lY3MWWZ1KV4EjZf9H0AGAOwb3DdC9333UsPlGHGC6FQllmL8ZUscRE1TvSDTsN6xWLnBFxWjQoRgriF19iGb4GIk',
    markdownKey: 'generic'
  },
  // Day 2
  {
    id: 'day2',
    title: 'Day 2: Multi-Agent Collaboration & Coordination',
    type: 'hub',
    status: 'completed',
    category: 'LIVESTREAM HUB',
    description: 'Explore hierarchal and mesh systems comprising multiple agents collaborating to perform complex, layered jobs.',
    estTime: '1.5 hours',
    day: 2,
    objectives: [
      'Learn orchestrator-worker hierarchy state models',
      'Configure real-time message relays using JSON streams',
      'Optimize inter-agent negotiation protocols'
    ],
    relatedResources: [
      { title: 'Day 2 Livestream archive', url: 'https://youtube.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEUE83Vobv1cs2Thoi9uvCSgo2gR7RLruRDF927MqQAr27-u2uJmv2tzKrCitSzNBwItQOq4INxvECxYzis6xkdVXM0lSNUAIyIbr6fKz4aiztds3zJKgGubGZdHrASBVoVXI2gJGkKxKInLrm9YY0kpK9XYO8FdBp3NeOG7GwdkmgkYo9ORNST0jmrP7XS0xrkJ1xEnXwcN3N_02PkkE1u81627fPuXSUJY47crJGPejX-yRolp0I2Tw6RCxyupl_tVjFWn7KJaw',
    markdownKey: 'generic'
  },
  {
    id: 'autogen',
    title: 'AutoGen Architectures Paper',
    type: 'whitepaper',
    status: 'completed',
    category: 'RESEARCH PAPER',
    description: 'Examine design methods for scalable conversational loops between computational system personas.',
    estTime: '25 mins',
    day: 2,
    objectives: [
      'Examine dialogue loops',
      'Explain agent termination criteria',
      'Formulate swarm cost management'
    ],
    relatedResources: [
      { title: 'View Summary on PapersWithCode', url: 'https://paperswithcode.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuPgIHawwJmhNaeVZNGzBj-lgs0Hjd8Q2_26QBnVYoVz29ciLDW6-iBaxvYle7HBmQdAyNIhDECVL_TfPPxSzVRJkMIKCNyh_JIAwyLx7_z9TKRaebWgo9G1uNQCFQMGJooJ_XQr7Vuk7_UfuYZbWKx1K5yW0WK-IglQJ0ODbmRaNlA29-BbwTKLRNmSVes5oU4kWoy73bgiB2DSm0X1jLYGFnU9_DprR8GQhS8HdCDO9pvd0lryAk8pN8UJNOgL7PPLplpWlezV0',
    markdownKey: 'generic'
  },
  // Day 3
  {
    id: 'day3',
    title: 'Day 3: Agentic RAG with Google Grounding',
    type: 'hub',
    status: 'not_started',
    category: 'LIVESTREAM HUB',
    description: 'Hook live APIs, databases, and Google Search results to make your agent answers absolutely reliable.',
    estTime: '2 hours',
    day: 3,
    objectives: [
      'Setup Google Search Grounding dynamically inside AI Studio',
      'Utilize vectors to filter large code repositories fast',
      'Measure citation truthfulness autonomously'
    ],
    relatedResources: [
      { title: 'Grounding Guides', url: 'https://cloud.google.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEUE83Vobv1cs2Thoi9uvCSgo2gR7RLruRDF927MqQAr27-u2uJmv2tzKrCitSzNBwItQOq4INxvECxYzis6xkdVXM0lSNUAIyIbr6fKz4aiztds3zJKgGubGZdHrASBVoVXI2gJGkKxKInLrm9YY0kpK9XYO8FdBp3NeOG7GwdkmgkYo9ORNST0jmrP7XS0xrkJ1xEnXwcN3N_02PkkE1u81627fPuXSUJY47crJGPejX-yRolp0I2Tw6RCxyupl_tVjFWn7KJaw',
    markdownKey: 'generic'
  },
  {
    id: 'vectordb',
    title: 'Intro to Vector Databases',
    type: 'video',
    status: 'completed',
    category: 'COURSE VIDEO',
    description: 'Learn vector space calculations, cosine similarities, and embedding indexes in simplified, visual slides.',
    estTime: '15 mins',
    day: 3,
    objectives: [
      'Conceptualize high-dimensional geometry similarities',
      'Compare local SQLite vector indexes with Cloud databases',
      'Identify critical filtering limitations'
    ],
    relatedResources: [
      { title: 'Watch Video Lesson', url: 'https://youtube.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvf6oWTBnXYtoS6ggUdv77SIgfHYMXlydt1MACMdm_vZBLoQCyL25WqgyNgwpyPXdJ294ufl--ovno9HB-aOncwzGNd8mmC9W93rq8q0AJICSUxUgIpf8xNiDQJzldo2m_Cp1DGShqeoc4LZzdD6gN7ClzdQfkeGE0A-ln0ewpW43KFRSdwf2lY3MWWZ1KV4EjZf9H0AGAOwb3DdC9333UsPlGHGC6FQllmL8ZUscRE1TvSDTsN6xWLnBFxWjQoRgriF19iGb4GIk',
    markdownKey: 'generic'
  },
  {
    id: 'grounding',
    title: 'Search Grounding Codelab',
    type: 'codelab',
    status: 'not_started',
    category: 'CODELAB TUTORIAL',
    description: 'Integrate live web searches into model generations to provide accurate answers about brand-new events.',
    estTime: '40 mins',
    day: 3,
    objectives: [
      'Configure search grounding parameters',
      'Format footnotes and citation links cleanly in UI',
      'Manage API throttle margins'
    ],
    relatedResources: [
      { title: 'Grounding Sandbox Editor', url: 'https://ai.studio' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4bPsukr2QFxWgQ_xevnEjwU4QeXVkUYmgewemQnfj0ZjA3W5IDAD_XNqijhG3OmD7m19vEFCxPN1VlYklfeDtt2vx2YpqJ6cDVSI7HSLw31tM8OHYgZF5SnAklFKf6tbYxQEbdG1CjGQLVTzXUWrKqt9BToPABksq55r9Mf8Y7a6k5wc956PC7rSpSHlWKzD20I7gQH2n7DrLqeIWd_m3VJDIwI0xbIhsQZC4sdVhx_qJ2na-nj68eOfYjB7uz6B5GlA0akg_bYY',
    markdownKey: 'generic'
  },
  // Day 4
  {
    id: 'day4',
    title: 'Day 4: Fine-Tuning or Security Safeguards',
    type: 'hub',
    status: 'locked',
    category: 'LIVESTREAM HUB',
    description: 'Discover prompt injection vectors, jailbreaking risks, and how to specialize agents using targeted dataset tuning.',
    estTime: '1.5 hours',
    day: 4,
    objectives: [
      'Simulate direct prompt-redirection hack styles securely',
      'Configure system prompts with ironclad safety boundaries',
      'Examine training parameters for weight customizations'
    ],
    relatedResources: [
      { title: 'Google Safety Guidelines', url: 'https://safety.google' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEUE83Vobv1cs2Thoi9uvCSgo2gR7RLruRDF927MqQAr27-u2uJmv2tzKrCitSzNBwItQOq4INxvECxYzis6xkdVXM0lSNUAIyIbr6fKz4aiztds3zJKgGubGZdHrASBVoVXI2gJGkKxKInLrm9YY0kpK9XYO8FdBp3NeOG7GwdkmgkYo9ORNST0jmrP7XS0xrkJ1xEnXwcN3N_02PkkE1u81627fPuXSUJY47crJGPejX-yRolp0I2Tw6RCxyupl_tVjFWn7KJaw',
    markdownKey: 'generic'
  },
  {
    id: 'secarticle',
    title: 'Prompt Injection Security',
    type: 'whitepaper',
    status: 'completed',
    category: 'TECHNICAL ARTICLE',
    description: 'Learn modern security practices regarding user inputs that run alongside system configurations.',
    estTime: '20 mins',
    day: 4,
    objectives: [
      'Establish input sanitization patterns',
      'Detect adversarial syntax sequences',
      'Measure shield response latency rates'
    ],
    relatedResources: [],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALxDyLwOGrZRUWeDE6rYI1M5b6JU8-FM4vVqqZM7Yedp-_aMKMP_KdCqP9pGkX_szNghmYdhF34mz3LfHZLzrFtC-uFFfnfhKKJm9xep1AHLomrqKWxMo09NjWll3qSahC1wA1L1hMfrU2G0ZZJ7vf5h-6mZdXYBFdz1A6WoGfsO4Qnxfc_mIR4DKmTuFk645pNpPT8XIP6x9NBp9yL_mIL86mGdmmqarlomOPi4uKZmohA6BRe8ry4kWd1IJunPEH92g5mHWsM3s',
    markdownKey: 'generic'
  },
  // Day 5
  {
    id: 'day5',
    title: 'Day 5: Production Evaluation & Continuous Logs',
    type: 'hub',
    status: 'locked',
    category: 'LIVESTREAM HUB',
    description: 'Evaluate accuracy systematically using automated benchmarks, and collect logs safely in production loops.',
    estTime: '1.5 hours',
    day: 5,
    objectives: [
      'Design test matrices and scenarios',
      'Calculate execution costs and token efficiency stats',
      'Build dashboard telemetry without exposing data leaks'
    ],
    relatedResources: [
      { title: 'Active evaluation frameworks on Kaggle', url: 'https://kaggle.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEUE83Vobv1cs2Thoi9uvCSgo2gR7RLruRDF927MqQAr27-u2uJmv2tzKrCitSzNBwItQOq4INxvECxYzis6xkdVXM0lSNUAIyIbr6fKz4aiztds3zJKgGubGZdHrASBVoVXI2gJGkKxKInLrm9YY0kpK9XYO8FdBp3NeOG7GwdkmgkYo9ORNST0jmrP7XS0xrkJ1xEnXwcN3N_02PkkE1u81627fPuXSUJY47crJGPejX-yRolp0I2Tw6RCxyupl_tVjFWn7KJaw',
    markdownKey: 'generic'
  },
  {
    id: 'eval',
    title: 'Agent Evaluation Frameworks',
    type: 'discussion',
    status: 'completed',
    category: 'COMMUNITY DISCUSSION',
    description: 'Join over 1,000 developers arguing about LLM-as-a-judge versus structured rules evaluations on Kaggle.',
    estTime: '30 mins',
    day: 5,
    objectives: [
      'Compare algorithmic scoring with human grades',
      'Setup standardized assertions',
      'Export benchmark charts'
    ],
    relatedResources: [
      { title: 'Join Thread on Kaggle Discord', url: 'https://discord.com' }
    ],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbpc8E__vBtf73ZukxhmSMG3QzbtmAkP8rtD75bRwlAMMpMe6O7sCLi8lFmumb98llTnWdmP89WD256Sn1jGPzi8tdMEoSxOM2TnEQUiGPpw_W9obmBU1k-6Akv4InTEDJYgRFeQkd3qXoNh_mXM9wuRheQOxxsMoINv-xLQ97rMDOsiwk9xXO-Biqt5T97PRwcknKr_OhyB7xDE7R0vyBXxxqUbUtWcKYI2JwtMRP7k-q2Bc_Ef-9OzVeDlXwMRLV_tUpeOkSAOA',
    markdownKey: 'generic'
  }
];

// Connection diagram positions for layout
export const INITIAL_FLOW_NODES = [
  // Day 0 (Slightly left or above)
  {
    id: 'day0',
    type: 'customCourseNode',
    position: { x: 50, y: 50 },
    data: COURSE_NODES.find(n => n.id === 'day0'),
  },
  // Day 1 Core
  {
    id: 'day1',
    type: 'customCourseNode',
    position: { x: 320, y: 220 },
    data: COURSE_NODES.find(n => n.id === 'day1'),
  },
  // Day 1 Children branches
  {
    id: 'alphaevolve',
    type: 'customCourseNode',
    position: { x: 50, y: 410 },
    data: COURSE_NODES.find(n => n.id === 'alphaevolve'),
  },
  {
    id: 'adk',
    type: 'customCourseNode',
    position: { x: 320, y: 410 },
    data: COURSE_NODES.find(n => n.id === 'adk'),
  },
  {
    id: 'gskills',
    type: 'customCourseNode',
    position: { x: 580, y: 410 },
    data: COURSE_NODES.find(n => n.id === 'gskills'),
  },

  // Day 2 Core (Offset right and down)
  {
    id: 'day2',
    type: 'customCourseNode',
    position: { x: 920, y: 150 },
    data: COURSE_NODES.find(n => n.id === 'day2'),
  },
  {
    id: 'autogen',
    type: 'customCourseNode',
    position: { x: 920, y: 350 },
    data: COURSE_NODES.find(n => n.id === 'autogen'),
  },

  // Day 3 Core
  {
    id: 'day3',
    type: 'customCourseNode',
    position: { x: 1300, y: 150 },
    data: COURSE_NODES.find(n => n.id === 'day3'),
  },
  {
    id: 'vectordb',
    type: 'customCourseNode',
    position: { x: 1200, y: 350 },
    data: COURSE_NODES.find(n => n.id === 'vectordb'),
  },
  {
    id: 'grounding',
    type: 'customCourseNode',
    position: { x: 1450, y: 350 },
    data: COURSE_NODES.find(n => n.id === 'grounding'),
  },

  // Day 4 Core
  {
    id: 'day4',
    type: 'customCourseNode',
    position: { x: 1800, y: 150 },
    data: COURSE_NODES.find(n => n.id === 'day4'),
  },
  {
    id: 'secarticle',
    type: 'customCourseNode',
    position: { x: 1800, y: 350 },
    data: COURSE_NODES.find(n => n.id === 'secarticle'),
  },

  // Day 5 Core
  {
    id: 'day5',
    type: 'customCourseNode',
    position: { x: 2150, y: 150 },
    data: COURSE_NODES.find(n => n.id === 'day5'),
  },
  {
    id: 'eval',
    type: 'customCourseNode',
    position: { x: 2150, y: 350 },
    data: COURSE_NODES.find(n => n.id === 'eval'),
  }
];

export const INITIAL_FLOW_EDGES = [
  // Day 0 to Day 1 core
  {
    id: 'e-day0-day1',
    source: 'day0',
    target: 'day1',
    animated: true,
    style: { stroke: '#34A853', strokeWidth: 3 },
  },
  // Day 1 Core to branches
  {
    id: 'e-day1-alpha',
    source: 'day1',
    target: 'alphaevolve',
    animated: true,
    style: { stroke: '#EA4335', strokeWidth: 2, strokeDasharray: '4 4' },
  },
  {
    id: 'e-day1-adk',
    source: 'day1',
    target: 'adk',
    animated: true,
    style: { stroke: '#4285F4', strokeWidth: 3 },
  },
  {
    id: 'e-day1-gskills',
    source: 'day1',
    target: 'gskills',
    style: { stroke: '#c2c6d5', strokeWidth: 2, strokeDasharray: '4 4' },
  },
  // Day 1 Hub node connected to Day 2 Hub node
  {
    id: 'e-day1-day2',
    source: 'day1',
    target: 'day2',
    animated: true,
    style: { stroke: '#4285F4', strokeWidth: 2, strokeDasharray: '6 6' },
  },
  // Day 2 Core to branches
  {
    id: 'e-day2-auto',
    source: 'day2',
    target: 'autogen',
    style: { stroke: '#c2c6d5', strokeWidth: 2 },
  },
  // Day 2 Hub to Day 3 Hub
  {
    id: 'e-day2-day3',
    source: 'day2',
    target: 'day3',
    style: { stroke: '#c2c6d5', strokeWidth: 2, strokeDasharray: '6 6' },
  },
  // Day 3 Core to branches
  {
    id: 'e-day3-vector',
    source: 'day3',
    target: 'vectordb',
    style: { stroke: '#c2c6d5', strokeWidth: 2 },
  },
  {
    id: 'e-day3-grounding',
    source: 'day3',
    target: 'grounding',
    style: { stroke: '#c2c6d5', strokeWidth: 2, strokeDasharray: '4 4' },
  },
  // Day 3 Hub to Day 4 Hub
  {
    id: 'e-day3-day4',
    source: 'day3',
    target: 'day4',
    style: { stroke: '#c2c6d5', strokeWidth: 2, strokeDasharray: '6 6' },
  },
  // Day 4 Core to branches
  {
    id: 'e-day4-sec',
    source: 'day4',
    target: 'secarticle',
    style: { stroke: '#c2c6d5', strokeWidth: 2, strokeDasharray: '4 4' },
  },
  // Day 4 Hub to Day 5 Hub
  {
    id: 'e-day4-day5',
    source: 'day4',
    target: 'day5',
    style: { stroke: '#c2c6d5', strokeWidth: 2, strokeDasharray: '6 6' },
  },
  // Day 5 Core to branches
  {
    id: 'e-day5-eval',
    source: 'day5',
    target: 'eval',
    style: { stroke: '#c2c6d5', strokeWidth: 2 },
  }
];
