export const RiskLevel = {
  VERY_LOW: 'VERY_LOW',
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL'
} as const;

export type RiskLevel = typeof RiskLevel[keyof typeof RiskLevel];

export const RiskStatus = {
  OPEN: 'OPEN',
  MITIGATED: 'MITIGATED',
  ACCEPTED: 'ACCEPTED',
  CLOSED: 'CLOSED'
} as const;

export type RiskStatus = typeof RiskStatus[keyof typeof RiskStatus];

export interface Risk {
  id: string;
  hazard: string;
  description?: string;
  likelihood: number; // 1-5
  impact: number; // 1-5
  score: number; // likelihood × impact
  riskLevel: RiskLevel;
  category?: string;
  owner?: string;
  status: RiskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRiskDto {
  hazard: string;
  description?: string;
  likelihood: number;
  impact: number;
  category?: string;
  owner?: string;
}

export interface UpdateRiskDto extends Partial<CreateRiskDto> {
  status?: RiskStatus;
}

export interface RiskQueryParams {
  page?: number;
  limit?: number;
  riskLevel?: RiskLevel;
  status?: RiskStatus;
  category?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface RiskAnalytics {
  totalRisks: number;
  riskDistribution: Record<RiskLevel, number>;
  statusDistribution: Record<RiskStatus, number>;
  categoryDistribution: Record<string, number>;
  averageScore: number;
  highestScore: number;
}