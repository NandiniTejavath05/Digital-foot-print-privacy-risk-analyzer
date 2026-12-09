export interface FootprintResult {
  platform: string;
  url: string;
  status: 'found' | 'not_found' | 'uncertain';
  category: 'social' | 'professional' | 'forum' | 'other';
}

export interface BreachInfo {
  name: string;
  date: string;
  description: string;
  dataExposed: string[];
}

export interface IdentityTheftRisk {
  riskType: string;
  probability: 'Low' | 'Medium' | 'High';
  description: string;
}

export interface TrackingExposure {
  trackerType: string;
  exposureLevel: 'Low' | 'Medium' | 'High';
  details: string;
}

export interface PrivacyReport {
  riskScore: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  summary: string;
  footprints: FootprintResult[];
  breaches: BreachInfo[];
  recommendations: string[];
  identityTheftRisks: IdentityTheftRisk[];
  trackingExposure: TrackingExposure[];
}
