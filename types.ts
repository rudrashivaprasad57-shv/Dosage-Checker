export enum RiskLevel {
  SAFE = 'Safe',
  LOW_RISK = 'Low Risk',
  MODERATE_RISK = 'Moderate Risk',
  HIGH_RISK = 'High Risk',
  UNKNOWN = 'Unknown'
}

export interface DosageReport {
  isSafe: boolean;
  riskLevel: RiskLevel;
  assessment: string;
  potentialInteractions: string;
  recommendations: string;
  alternatives: string[];
  sources: {
    uri: string;
    title: string;
  }[];
}