import express from 'express';
import cors from 'cors';
import { format, addDays, isBefore, differenceInDays } from 'date-fns';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock database
const policies = [
  {
    id: 'POL-2024-001',
    policyHolder: 'Acme Manufacturing Inc.',
    type: 'Commercial Property',
    premium: 125000,
    renewalDate: format(addDays(new Date(), 15), 'yyyy-MM-dd'),
    status: 'urgent',
    riskScore: 92,
    lastYearClaims: 2,
    claimAmount: 45000,
    coverageAmount: 5000000,
    industry: 'Manufacturing',
    yearsWithCompany: 8
  },
  {
    id: 'POL-2024-002',
    policyHolder: 'TechStart Solutions LLC',
    type: 'General Liability',
    premium: 48000,
    renewalDate: format(addDays(new Date(), 45), 'yyyy-MM-dd'),
    status: 'medium',
    riskScore: 68,
    lastYearClaims: 0,
    claimAmount: 0,
    coverageAmount: 2000000,
    industry: 'Technology',
    yearsWithCompany: 3
  },
  {
    id: 'POL-2024-003',
    policyHolder: 'Green Valley Farms',
    type: 'Agricultural Insurance',
    premium: 89500,
    renewalDate: format(addDays(new Date(), 8), 'yyyy-MM-dd'),
    status: 'urgent',
    riskScore: 85,
    lastYearClaims: 3,
    claimAmount: 125000,
    coverageAmount: 3500000,
    industry: 'Agriculture',
    yearsWithCompany: 12
  },
  {
    id: 'POL-2024-004',
    policyHolder: 'Downtown Medical Center',
    type: 'Professional Liability',
    premium: 245000,
    renewalDate: format(addDays(new Date(), 60), 'yyyy-MM-dd'),
    status: 'low',
    riskScore: 45,
    lastYearClaims: 1,
    claimAmount: 15000,
    coverageAmount: 10000000,
    industry: 'Healthcare',
    yearsWithCompany: 15
  },
  {
    id: 'POL-2024-005',
    policyHolder: 'Citywide Construction Co.',
    type: 'Workers Compensation',
    premium: 186000,
    renewalDate: format(addDays(new Date(), 22), 'yyyy-MM-dd'),
    status: 'medium',
    riskScore: 74,
    lastYearClaims: 5,
    claimAmount: 87000,
    coverageAmount: 8000000,
    industry: 'Construction',
    yearsWithCompany: 6
  },
  {
    id: 'POL-2024-006',
    policyHolder: 'Marina Bay Restaurants',
    type: 'Business Owners Policy',
    premium: 62000,
    renewalDate: format(addDays(new Date(), 90), 'yyyy-MM-dd'),
    status: 'low',
    riskScore: 52,
    lastYearClaims: 1,
    claimAmount: 8500,
    coverageAmount: 1500000,
    industry: 'Hospitality',
    yearsWithCompany: 4
  }
];

// AI-powered functions
function generateRenewalBrief(policy) {
  const daysUntilRenewal = differenceInDays(new Date(policy.renewalDate), new Date());
  const claimRatio = (policy.claimAmount / policy.premium * 100).toFixed(1);

  return {
    summary: `${policy.policyHolder} - ${policy.type} policy renewal in ${daysUntilRenewal} days`,
    keyPoints: [
      `Premium: $${policy.premium.toLocaleString()} | Coverage: $${policy.coverageAmount.toLocaleString()}`,
      `Risk Score: ${policy.riskScore}/100 (${policy.status.toUpperCase()} priority)`,
      `Claims: ${policy.lastYearClaims} claims totaling $${policy.claimAmount.toLocaleString()} (${claimRatio}% of premium)`,
      `Relationship: ${policy.yearsWithCompany} years with company`,
      policy.lastYearClaims === 0 ? '✓ No claims - excellent renewal candidate' :
      policy.lastYearClaims > 3 ? '⚠ High claim frequency - review terms' : '✓ Acceptable claim history'
    ],
    recommendation: policy.riskScore > 80 ?
      'HIGH PRIORITY: Schedule immediate review. Consider premium adjustment or coverage modifications.' :
      policy.riskScore > 60 ?
      'MEDIUM PRIORITY: Standard renewal process. Monitor claim trends.' :
      'LOW PRIORITY: Excellent account. Consider offering multi-year discount.',
    marketIntelligence: `Industry trends for ${policy.industry}: Rates stable, competitive market. ${policy.yearsWithCompany > 5 ? 'Strong retention opportunity.' : 'Build relationship for long-term retention.'}`
  };
}

function generateOutreachEmail(policy, brief) {
  const firstName = policy.policyHolder.split(' ')[0];

  const templates = {
    urgent: {
      subject: `Urgent: ${policy.type} Policy Renewal - Action Required`,
      body: `Dear ${firstName} Team,

I hope this message finds you well. I'm reaching out regarding your ${policy.type} policy (${policy.id}) which is scheduled for renewal on ${format(new Date(policy.renewalDate), 'MMMM d, yyyy')}.

Key Renewal Details:
• Current Premium: $${policy.premium.toLocaleString()}
• Coverage Amount: $${policy.coverageAmount.toLocaleString()}
• Years as Client: ${policy.yearsWithCompany} years

Given your renewal date is approaching, I'd like to schedule a brief call this week to:
1. Review your current coverage and ensure it aligns with your business needs
2. Discuss any changes in your operations that may affect your policy
3. Explore potential savings and coverage enhancements

${policy.lastYearClaims > 2 ?
`I've noted ${policy.lastYearClaims} claims this year. Let's discuss strategies to minimize future losses and potentially reduce your premium.` :
`Your excellent claims history positions you well for renewal. Let's discuss how we can recognize this with competitive terms.`}

Please let me know your availability for a 15-minute call this week.

Best regards,
Your Insurance Broker Team`
    },
    medium: {
      subject: `${policy.type} Policy Renewal - Let's Connect`,
      body: `Dear ${firstName} Team,

I hope you're doing well. Your ${policy.type} policy (${policy.id}) is coming up for renewal on ${format(new Date(policy.renewalDate), 'MMMM d, yyyy')}.

Current Policy Snapshot:
• Premium: $${policy.premium.toLocaleString()}
• Coverage: $${policy.coverageAmount.toLocaleString()}
• Claims History: ${policy.lastYearClaims} claim${policy.lastYearClaims !== 1 ? 's' : ''} this period

As we approach your renewal, I'd like to schedule a conversation to:
• Review your coverage and identify any gaps
• Discuss market conditions and pricing
• Explore opportunities for improved terms

${policy.yearsWithCompany > 5 ?
`We truly value our ${policy.yearsWithCompany}-year partnership and want to ensure you continue to receive exceptional value and service.` :
`We're committed to building a long-term partnership and want to ensure your coverage evolves with your business.`}

Would you be available for a call in the next two weeks?

Best regards,
Your Insurance Broker Team`
    },
    low: {
      subject: `${policy.type} Policy Renewal Notice - ${format(new Date(policy.renewalDate), 'MMMM yyyy')}`,
      body: `Dear ${firstName} Team,

I hope this finds you well. This is a friendly reminder that your ${policy.type} policy (${policy.id}) will renew on ${format(new Date(policy.renewalDate), 'MMMM d, yyyy')}.

Your Policy at a Glance:
• Current Premium: $${policy.premium.toLocaleString()}
• Coverage Amount: $${policy.coverageAmount.toLocaleString()}
• Claims: ${policy.lastYearClaims} (Excellent record!)

${policy.lastYearClaims === 0 ?
`Your outstanding claims-free record reflects your commitment to risk management. We may be able to offer enhanced terms at renewal.` :
`Your strong account performance makes this an excellent candidate for renewal.`}

I'll be reaching out closer to your renewal date, but please don't hesitate to contact me if:
• Your business operations have changed
• You'd like to review additional coverage options
• You have any questions about your policy

Thank you for your continued trust in our services.

Best regards,
Your Insurance Broker Team`
    }
  };

  const template = templates[policy.status];
  return {
    subject: template.subject,
    body: template.body,
    tone: policy.status === 'urgent' ? 'professional-urgent' : policy.status === 'medium' ? 'professional-friendly' : 'informational',
    suggestedSendDate: policy.status === 'urgent' ? 'Immediately' : policy.status === 'medium' ? 'Within 3 days' : 'Within 1 week'
  };
}

function answerQuestion(question, policies) {
  const lowerQ = question.toLowerCase();

  if (lowerQ.includes('how many') && (lowerQ.includes('urgent') || lowerQ.includes('priority'))) {
    const urgentCount = policies.filter(p => p.status === 'urgent').length;
    const urgentPolicies = policies.filter(p => p.status === 'urgent');
    return {
      answer: `You have ${urgentCount} urgent policies requiring immediate attention.`,
      details: urgentPolicies.map(p => `• ${p.policyHolder} (${p.id}) - Renews in ${differenceInDays(new Date(p.renewalDate), new Date())} days`),
      data: urgentPolicies
    };
  }

  if (lowerQ.includes('total premium') || lowerQ.includes('total revenue')) {
    const total = policies.reduce((sum, p) => sum + p.premium, 0);
    return {
      answer: `Total premium across all policies: $${total.toLocaleString()}`,
      details: [`Breakdown: ${policies.length} policies`, `Average premium: $${Math.round(total/policies.length).toLocaleString()}`],
      data: { total, average: Math.round(total/policies.length), count: policies.length }
    };
  }

  if (lowerQ.includes('highest risk') || lowerQ.includes('most risky')) {
    const sorted = [...policies].sort((a, b) => b.riskScore - a.riskScore);
    const top3 = sorted.slice(0, 3);
    return {
      answer: 'Top 3 highest risk policies:',
      details: top3.map(p => `• ${p.policyHolder} - Risk Score: ${p.riskScore} (${p.lastYearClaims} claims, $${p.claimAmount.toLocaleString()})`),
      data: top3
    };
  }

  if (lowerQ.includes('next week') || lowerQ.includes('soon')) {
    const nextWeek = policies.filter(p => {
      const days = differenceInDays(new Date(p.renewalDate), new Date());
      return days >= 0 && days <= 7;
    });
    return {
      answer: `${nextWeek.length} policies renewing in the next 7 days:`,
      details: nextWeek.map(p => `• ${p.policyHolder} - ${format(new Date(p.renewalDate), 'MMM d')} (${differenceInDays(new Date(p.renewalDate), new Date())} days)`),
      data: nextWeek
    };
  }

  if (lowerQ.includes('no claims') || lowerQ.includes('claims free') || lowerQ.includes('zero claims')) {
    const noClaims = policies.filter(p => p.lastYearClaims === 0);
    return {
      answer: `${noClaims.length} policies with no claims this year:`,
      details: noClaims.map(p => `• ${p.policyHolder} - ${p.yearsWithCompany} years with company, $${p.premium.toLocaleString()} premium`),
      data: noClaims
    };
  }

  return {
    answer: 'I can help you with questions about:',
    details: [
      '• Urgent or priority renewals',
      '• Total premiums and revenue',
      '• Highest risk policies',
      '• Upcoming renewals',
      '• Claims history and analysis',
      '• Policy details and recommendations'
    ],
    data: null
  };
}

// API Endpoints
app.get('/api/policies', (req, res) => {
  const { status, sortBy } = req.query;

  let filtered = [...policies];

  if (status && status !== 'all') {
    filtered = filtered.filter(p => p.status === status);
  }

  if (sortBy === 'date') {
    filtered.sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate));
  } else if (sortBy === 'risk') {
    filtered.sort((a, b) => b.riskScore - a.riskScore);
  } else if (sortBy === 'premium') {
    filtered.sort((a, b) => b.premium - a.premium);
  }

  res.json(filtered);
});

app.get('/api/policies/:id', (req, res) => {
  const policy = policies.find(p => p.id === req.params.id);
  if (!policy) {
    return res.status(404).json({ error: 'Policy not found' });
  }
  res.json(policy);
});

app.get('/api/policies/:id/brief', (req, res) => {
  const policy = policies.find(p => p.id === req.params.id);
  if (!policy) {
    return res.status(404).json({ error: 'Policy not found' });
  }
  const brief = generateRenewalBrief(policy);
  res.json(brief);
});

app.get('/api/policies/:id/email', (req, res) => {
  const policy = policies.find(p => p.id === req.params.id);
  if (!policy) {
    return res.status(404).json({ error: 'Policy not found' });
  }
  const brief = generateRenewalBrief(policy);
  const email = generateOutreachEmail(policy, brief);
  res.json(email);
});

app.post('/api/ask', (req, res) => {
  const { question } = req.body;
  if (!question) {
    return res.status(400).json({ error: 'Question is required' });
  }

  const response = answerQuestion(question, policies);
  res.json(response);
});

app.get('/api/dashboard', (req, res) => {
  const urgentCount = policies.filter(p => p.status === 'urgent').length;
  const mediumCount = policies.filter(p => p.status === 'medium').length;
  const lowCount = policies.filter(p => p.status === 'low').length;
  const totalPremium = policies.reduce((sum, p) => sum + p.premium, 0);
  const avgRiskScore = Math.round(policies.reduce((sum, p) => sum + p.riskScore, 0) / policies.length);
  const totalClaims = policies.reduce((sum, p) => sum + p.lastYearClaims, 0);

  const next30Days = policies.filter(p => {
    const days = differenceInDays(new Date(p.renewalDate), new Date());
    return days >= 0 && days <= 30;
  }).length;

  res.json({
    totalPolicies: policies.length,
    urgentCount,
    mediumCount,
    lowCount,
    totalPremium,
    avgRiskScore,
    totalClaims,
    renewalsNext30Days: next30Days
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Broker Copilot API running on http://localhost:${PORT}`);
  console.log(`📊 Loaded ${policies.length} policies`);
});
