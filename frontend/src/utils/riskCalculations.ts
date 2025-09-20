import { RiskLevel } from '../types/risk';

export const LIKELIHOOD_SCALE = [
  { value: 1, label: 'Rare', description: 'The hazard is extremely unlikely to occur' },
  { value: 2, label: 'Unlikely', description: 'The hazard could occur but probably will not' },
  { value: 3, label: 'Possible', description: 'The hazard might occur' },
  { value: 4, label: 'Likely', description: 'The hazard is likely to occur' },
  { value: 5, label: 'Certain', description: 'The hazard is expected to occur' }
];

export const IMPACT_SCALE = [
  { value: 1, label: 'Insignificant', description: 'Negligible impact on operations' },
  { value: 2, label: 'Minor', description: 'Slight impact with minimal consequences' },
  { value: 3, label: 'Moderate', description: 'Moderate impact requiring management attention' },
  { value: 4, label: 'Serious', description: 'Significant impact requiring immediate action' },
  { value: 5, label: 'Catastrophic', description: 'Severe impact with major consequences' }
];

export const SIMPLE_3X3_LIKELIHOOD = [
  { value: 1, label: 'Low' },
  { value: 2, label: 'Medium' },
  { value: 3, label: 'High' }
];

export const SIMPLE_3X3_IMPACT = [
  { value: 1, label: 'Slight' },
  { value: 2, label: 'Moderate' },
  { value: 3, label: 'Extreme' }
];

export function calculateRiskScore(likelihood: number, impact: number): number {
  return likelihood * impact;
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 20) return RiskLevel.CRITICAL;
  if (score >= 15) return RiskLevel.HIGH;
  if (score >= 10) return RiskLevel.MEDIUM;
  if (score >= 5) return RiskLevel.LOW;
  return RiskLevel.VERY_LOW;
}

export function getRiskColor(level: RiskLevel): string {
  switch (level) {
    case RiskLevel.CRITICAL: return 'bg-red-600';
    case RiskLevel.HIGH: return 'bg-orange-500';
    case RiskLevel.MEDIUM: return 'bg-yellow-400';
    case RiskLevel.LOW: return 'bg-lime-400';
    case RiskLevel.VERY_LOW: return 'bg-emerald-400';
    default: return 'bg-gray-400';
  }
}

export function getRiskTextColor(level: RiskLevel): string {
  switch (level) {
    case RiskLevel.CRITICAL: return 'text-white';
    case RiskLevel.HIGH: return 'text-white';
    case RiskLevel.MEDIUM: return 'text-black';
    case RiskLevel.LOW: return 'text-black';
    case RiskLevel.VERY_LOW: return 'text-black';
    default: return 'text-black';
  }
}

export function get3x3RiskLevel(likelihood: number, impact: number): RiskLevel {
  const combinations: Record<string, RiskLevel> = {
    '1-1': RiskLevel.VERY_LOW,
    '1-2': RiskLevel.LOW,
    '1-3': RiskLevel.MEDIUM,
    '2-1': RiskLevel.LOW,
    '2-2': RiskLevel.MEDIUM,
    '2-3': RiskLevel.HIGH,
    '3-1': RiskLevel.MEDIUM,
    '3-2': RiskLevel.HIGH,
    '3-3': RiskLevel.CRITICAL
  };

  const key = `${likelihood}-${impact}`;
  return combinations[key] || RiskLevel.VERY_LOW;
}

export function map5x5to3x3(value: number): number {
  if (value <= 2) return 1;
  if (value <= 3) return 2;
  return 3;
}