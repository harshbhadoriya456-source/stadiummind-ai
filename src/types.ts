export interface Incident {
  id: string;
  title: string;
  sector: string;
  severity: 'low' | 'medium' | 'high';
  status: 'active' | 'mitigating' | 'resolved';
  timestamp: string;
  description: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  status: 'pending' | 'success' | 'alert' | 'info';
  description: string;
}

export interface AIAgent {
  id: string;
  name: string;
  role: 'Supervisor' | 'Crowd' | 'Security' | 'Transport' | 'Accessibility';
  status: 'idle' | 'processing' | 'deploying' | 'resolved' | 'warning';
  task: string;
  confidence: number;
}

export interface DecisionNode {
  id: string;
  label: string;
  type: 'agent' | 'human' | 'action' | 'outcome';
  status: 'idle' | 'active' | 'success' | 'warning';
  details: string;
}

export interface SparklinePoint {
  value: number;
  label: string;
}
