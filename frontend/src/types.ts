export enum AppStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface Recommendation {
  id: string;
  category: 'WAREHOUSE' | 'QUERY' | 'STORAGE' | 'CLUSTERING';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
  potentialSavings: string;
}

export interface CostData {
  date: string;
  credits: number;
  cost: number;
}

export interface AnalysisResult {
  totalCost: number;
  projectedCost: number;
  inefficiencyScore: number;
  topDrivers: { name: string; cost: number; percentage: number }[];
  recommendations: Recommendation[];
  dailyCosts: CostData[];
}

export interface UserSession {
  token: string;
  username: string;
  role: string;
}

export enum TabView {
  DASHBOARD = 'DASHBOARD',
  UPLOAD = 'UPLOAD',
  ANALYSIS = 'ANALYSIS',
  SETTINGS = 'SETTINGS',
  BACKEND_CODE = 'BACKEND_CODE'
}
