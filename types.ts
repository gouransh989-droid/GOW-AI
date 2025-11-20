export enum Role {
  USER = 'user',
  MODEL = 'model',
}

export interface ChatMessage {
  role: Role;
  content: string;
  imageUrl?: string;
}

// Insurance Broker Types
export enum PolicyType {
  COMMERCIAL_PROPERTY = 'Commercial Property',
  GENERAL_LIABILITY = 'General Liability',
  WORKERS_COMP = 'Workers Compensation',
  CYBER_LIABILITY = 'Cyber Liability',
  PROFESSIONAL_LIABILITY = 'Professional Liability',
  AUTO = 'Commercial Auto',
}

export enum PolicyStatus {
  ACTIVE = 'Active',
  EXPIRING_SOON = 'Expiring Soon',
  EXPIRED = 'Expired',
  RENEWED = 'Renewed',
}

export enum PriorityLevel {
  CRITICAL = 'Critical',
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low',
}

export interface Policy {
  id: string;
  policyNumber: string;
  clientName: string;
  clientEmail: string;
  policyType: PolicyType;
  carrier: string;
  premium: number;
  expiryDate: string;
  status: PolicyStatus;
  priority: PriorityLevel;
  coverageAmount: number;
  lastContactDate?: string;
  notes?: string;
  claimsHistory: number;
  yearsWithClient: number;
}

export interface RenewalBrief {
  policyId: string;
  summary: string;
  keyPoints: string[];
  recommendations: string[];
  generatedAt: string;
}

export interface EmailDraft {
  to: string;
  subject: string;
  body: string;
  generatedAt: string;
}

export type ViewType = 'dashboard' | 'pipeline' | 'email' | 'qa';
