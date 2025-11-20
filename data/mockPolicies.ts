import { Policy, PolicyType, PolicyStatus, PriorityLevel } from '../types';

export const mockPolicies: Policy[] = [
  {
    id: '1',
    policyNumber: 'CP-2024-001',
    clientName: 'Acme Manufacturing Inc.',
    clientEmail: 'john.smith@acmemanufacturing.com',
    policyType: PolicyType.COMMERCIAL_PROPERTY,
    carrier: 'Hartford Insurance',
    premium: 125000,
    expiryDate: '2025-12-15',
    status: PolicyStatus.EXPIRING_SOON,
    priority: PriorityLevel.CRITICAL,
    coverageAmount: 5000000,
    lastContactDate: '2025-10-20',
    notes: 'Large client, high retention priority. Recent facility expansion.',
    claimsHistory: 1,
    yearsWithClient: 8,
  },
  {
    id: '2',
    policyNumber: 'GL-2024-045',
    clientName: 'TechStart Solutions LLC',
    clientEmail: 'sarah.johnson@techstart.io',
    policyType: PolicyType.GENERAL_LIABILITY,
    carrier: 'Travelers',
    premium: 45000,
    expiryDate: '2025-12-20',
    status: PolicyStatus.EXPIRING_SOON,
    priority: PriorityLevel.HIGH,
    coverageAmount: 2000000,
    lastContactDate: '2025-11-01',
    notes: 'Growing tech company, potential for additional coverage.',
    claimsHistory: 0,
    yearsWithClient: 3,
  },
  {
    id: '3',
    policyNumber: 'WC-2024-089',
    clientName: 'BuildRight Construction',
    clientEmail: 'mike.davis@buildright.com',
    policyType: PolicyType.WORKERS_COMP,
    carrier: 'Liberty Mutual',
    premium: 89000,
    expiryDate: '2025-12-10',
    status: PolicyStatus.EXPIRING_SOON,
    priority: PriorityLevel.CRITICAL,
    coverageAmount: 1000000,
    lastContactDate: '2025-09-15',
    notes: 'High-risk industry, needs immediate attention. Multiple claims last year.',
    claimsHistory: 4,
    yearsWithClient: 5,
  },
  {
    id: '4',
    policyNumber: 'CY-2024-023',
    clientName: 'DataSecure Systems',
    clientEmail: 'lisa.chen@datasecure.com',
    policyType: PolicyType.CYBER_LIABILITY,
    carrier: 'Chubb',
    premium: 67000,
    expiryDate: '2026-01-15',
    status: PolicyStatus.ACTIVE,
    priority: PriorityLevel.MEDIUM,
    coverageAmount: 3000000,
    lastContactDate: '2025-11-10',
    notes: 'Excellent client relationship. Interested in increasing coverage.',
    claimsHistory: 0,
    yearsWithClient: 2,
  },
  {
    id: '5',
    policyNumber: 'PL-2024-067',
    clientName: 'Apex Consulting Group',
    clientEmail: 'robert.williams@apexconsulting.com',
    policyType: PolicyType.PROFESSIONAL_LIABILITY,
    carrier: 'AIG',
    premium: 34000,
    expiryDate: '2025-12-25',
    status: PolicyStatus.EXPIRING_SOON,
    priority: PriorityLevel.MEDIUM,
    coverageAmount: 1500000,
    lastContactDate: '2025-10-30',
    notes: 'Standard renewal expected. No issues.',
    claimsHistory: 0,
    yearsWithClient: 6,
  },
  {
    id: '6',
    policyNumber: 'CA-2024-112',
    clientName: 'Swift Logistics Corp',
    clientEmail: 'jennifer.martinez@swiftlogistics.com',
    policyType: PolicyType.AUTO,
    carrier: 'Progressive',
    premium: 156000,
    expiryDate: '2025-12-08',
    status: PolicyStatus.EXPIRING_SOON,
    priority: PriorityLevel.CRITICAL,
    coverageAmount: 2500000,
    lastContactDate: '2025-11-05',
    notes: 'Fleet of 45 vehicles. Price-sensitive client, may shop around.',
    claimsHistory: 3,
    yearsWithClient: 4,
  },
  {
    id: '7',
    policyNumber: 'CP-2024-078',
    clientName: 'Green Valley Retail',
    clientEmail: 'david.brown@greenvalley.com',
    policyType: PolicyType.COMMERCIAL_PROPERTY,
    carrier: 'Nationwide',
    premium: 52000,
    expiryDate: '2026-02-01',
    status: PolicyStatus.ACTIVE,
    priority: PriorityLevel.LOW,
    coverageAmount: 1800000,
    lastContactDate: '2025-11-15',
    notes: 'Recently renewed. All good.',
    claimsHistory: 1,
    yearsWithClient: 7,
  },
  {
    id: '8',
    policyNumber: 'GL-2024-091',
    clientName: 'Wellness First Clinics',
    clientEmail: 'amanda.taylor@wellnessfirst.com',
    policyType: PolicyType.GENERAL_LIABILITY,
    carrier: 'Zurich',
    premium: 41000,
    expiryDate: '2025-12-18',
    status: PolicyStatus.EXPIRING_SOON,
    priority: PriorityLevel.HIGH,
    coverageAmount: 2000000,
    lastContactDate: '2025-10-25',
    notes: 'Healthcare client, compliance-focused. Needs detailed renewal brief.',
    claimsHistory: 0,
    yearsWithClient: 9,
  },
];

export const calculatePriorityScore = (policy: Policy): number => {
  let score = 0;
  
  // Premium weight (higher premium = higher priority)
  if (policy.premium > 100000) score += 40;
  else if (policy.premium > 50000) score += 30;
  else if (policy.premium > 25000) score += 20;
  else score += 10;
  
  // Days until expiry (sooner = higher priority)
  const daysUntilExpiry = Math.floor(
    (new Date(policy.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );
  if (daysUntilExpiry < 30) score += 30;
  else if (daysUntilExpiry < 60) score += 20;
  else if (daysUntilExpiry < 90) score += 10;
  
  // Claims history (more claims = higher priority/risk)
  score += policy.claimsHistory * 5;
  
  // Years with client (longer relationship = higher retention priority)
  if (policy.yearsWithClient > 5) score += 15;
  else if (policy.yearsWithClient > 3) score += 10;
  else score += 5;
  
  // Last contact date (no recent contact = higher priority)
  if (policy.lastContactDate) {
    const daysSinceContact = Math.floor(
      (new Date().getTime() - new Date(policy.lastContactDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    if (daysSinceContact > 30) score += 15;
    else if (daysSinceContact > 14) score += 10;
  }
  
  return score;
};
