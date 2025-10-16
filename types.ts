
export interface UserInput {
  age: string;
  weight: string;
  gender: 'male' | 'female' | 'other' | '';
  conditions: string;
  allergies: string;
  medications: string;
  drugToCheck: string;
  dosage: string;
}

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
  recommendations: string;
  alternatives: string[];
}
