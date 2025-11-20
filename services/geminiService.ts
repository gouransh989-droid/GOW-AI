import { GoogleGenAI } from "@google/genai";
import { Policy, RenewalBrief, EmailDraft } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || 'placeholder-key' });
const textModel = 'gemini-2.5-flash';

const brokerSystemInstruction = `You are an expert Insurance Broker AI Assistant specializing in commercial insurance renewals. Your role is to help brokers manage their renewal pipeline efficiently by:

1. Generating concise, actionable renewal briefs
2. Drafting professional client outreach emails
3. Answering questions about policies and renewal strategies
4. Providing insights on risk assessment and pricing

Guidelines:
- Be professional, clear, and concise
- Focus on actionable insights
- Highlight key risk factors and opportunities
- Use insurance industry terminology appropriately
- Maintain data security and confidentiality awareness
- Provide transparent, explainable recommendations`;

// Generate a renewal brief for a policy
export async function generateRenewalBrief(policy: Policy): Promise<RenewalBrief> {
  if (!API_KEY) {
    return {
      policyId: policy.id,
      summary: "API Key not configured",
      keyPoints: [],
      recommendations: [],
      generatedAt: new Date().toISOString(),
    };
  }

  try {
    const prompt = `Generate a concise renewal brief for the following insurance policy:

Policy Details:
- Client: ${policy.clientName}
- Policy Type: ${policy.policyType}
- Policy Number: ${policy.policyNumber}
- Carrier: ${policy.carrier}
- Premium: $${policy.premium.toLocaleString()}
- Coverage Amount: $${policy.coverageAmount.toLocaleString()}
- Expiry Date: ${policy.expiryDate}
- Claims History: ${policy.claimsHistory} claims
- Years with Client: ${policy.yearsWithClient} years
- Priority: ${policy.priority}
- Notes: ${policy.notes || 'None'}

Please provide:
1. A brief summary (2-3 sentences)
2. 3-5 key points about this renewal
3. 2-4 actionable recommendations

Format your response as JSON with keys: summary, keyPoints (array), recommendations (array)`;

    const response = await ai.models.generateContent({
      model: textModel,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction: brokerSystemInstruction,
        responseFormat: { type: 'json' },
      },
    });

    const parsed = JSON.parse(response.text);
    return {
      policyId: policy.id,
      summary: parsed.summary || '',
      keyPoints: parsed.keyPoints || [],
      recommendations: parsed.recommendations || [],
      generatedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Error generating renewal brief:", error);
    return {
      policyId: policy.id,
      summary: `${policy.clientName} - ${policy.policyType} policy expiring ${policy.expiryDate}. Premium: $${policy.premium.toLocaleString()}.`,
      keyPoints: [
        `${policy.claimsHistory} claims in history`,
        `${policy.yearsWithClient} year client relationship`,
        `Priority level: ${policy.priority}`,
      ],
      recommendations: [
        'Review current coverage adequacy',
        'Contact client for renewal discussion',
      ],
      generatedAt: new Date().toISOString(),
    };
  }
}

// Draft a renewal outreach email
export async function draftRenewalEmail(policy: Policy, brief?: RenewalBrief): Promise<EmailDraft> {
  if (!API_KEY) {
    return {
      to: policy.clientEmail,
      subject: `Policy Renewal - ${policy.policyNumber}`,
      body: "API Key not configured",
      generatedAt: new Date().toISOString(),
    };
  }

  try {
    const briefContext = brief 
      ? `\n\nRenewal Brief Summary:\n${brief.summary}\n\nKey Points:\n${brief.keyPoints.join('\n')}`
      : '';

    const prompt = `Draft a professional renewal outreach email for the following insurance policy:

Policy Details:
- Client: ${policy.clientName}
- Policy Type: ${policy.policyType}
- Policy Number: ${policy.policyNumber}
- Carrier: ${policy.carrier}
- Premium: $${policy.premium.toLocaleString()}
- Expiry Date: ${policy.expiryDate}
- Years with Client: ${policy.yearsWithClient} years
${briefContext}

The email should:
1. Be professional and personalized
2. Remind them of the upcoming renewal
3. Highlight the value of their current coverage
4. Invite them to discuss any changes or questions
5. Include a clear call-to-action

Format your response as JSON with keys: subject, body`;

    const response = await ai.models.generateContent({
      model: textModel,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction: brokerSystemInstruction,
        responseFormat: { type: 'json' },
      },
    });

    const parsed = JSON.parse(response.text);
    return {
      to: policy.clientEmail,
      subject: parsed.subject || `Renewal Reminder - ${policy.policyNumber}`,
      body: parsed.body || '',
      generatedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Error drafting email:", error);
    return {
      to: policy.clientEmail,
      subject: `Important: Policy Renewal - ${policy.policyNumber}`,
      body: `Dear ${policy.clientName},\n\nI hope this email finds you well. I'm reaching out regarding your ${policy.policyType} policy (${policy.policyNumber}) which is set to expire on ${policy.expiryDate}.\n\nI'd like to schedule a time to discuss your renewal and ensure your coverage continues to meet your needs.\n\nPlease let me know your availability for a brief call.\n\nBest regards,\nYour Insurance Broker`,
      generatedAt: new Date().toISOString(),
    };
  }
}

// Answer questions about policies using AI
export async function answerPolicyQuestion(question: string, policies: Policy[]): Promise<string> {
  if (!API_KEY) {
    return "API Key is not configured. Unable to answer questions.";
  }

  try {
    const policyContext = policies.map(p => 
      `${p.clientName} - ${p.policyType} (${p.policyNumber}): $${p.premium.toLocaleString()}, expires ${p.expiryDate}, ${p.claimsHistory} claims, Priority: ${p.priority}`
    ).join('\n');

    const prompt = `Based on the following policy data, answer this question: "${question}"

Policy Data:
${policyContext}

Provide a clear, concise answer with specific data points when relevant.`;

    const response = await ai.models.generateContent({
      model: textModel,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction: brokerSystemInstruction,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error answering question:", error);
    return "I'm having trouble processing your question right now. Please try again.";
  }
}
