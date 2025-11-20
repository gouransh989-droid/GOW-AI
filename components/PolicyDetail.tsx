import React, { useState, useEffect } from 'react';

interface PolicyDetailProps {
  policy: any;
  onBack: () => void;
}

const PolicyDetail: React.FC<PolicyDetailProps> = ({ policy, onBack }) => {
  const [brief, setBrief] = useState<any>(null);
  const [email, setEmail] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBriefAndEmail();
  }, [policy.id]);

  const loadBriefAndEmail = async () => {
    setLoading(true);
    try {
      const [briefRes, emailRes] = await Promise.all([
        fetch(`/api/policies/${policy.id}/brief`),
        fetch(`/api/policies/${policy.id}/email`)
      ]);
      const briefData = await briefRes.json();
      const emailData = await emailRes.json();
      setBrief(briefData);
      setEmail(emailData);
    } catch (error) {
      console.error('Error loading policy details:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return {
      formatted: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      daysUntil: diffDays
    };
  };

  const dateInfo = formatDate(policy.renewalDate);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied to clipboard!`);
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span>Back to Pipeline</span>
      </button>

      {/* Policy Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{policy.policyHolder}</h1>
            <p className="text-lg text-gray-600 mt-1">{policy.type}</p>
            <p className="text-sm text-gray-500 mt-1">{policy.id}</p>
          </div>
          <div className="text-right">
            <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
              policy.status === 'urgent' ? 'bg-red-100 text-red-800' :
              policy.status === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-green-100 text-green-800'
            }`}>
              {policy.status.toUpperCase()} PRIORITY
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          <div>
            <p className="text-sm text-gray-500 mb-1">Renewal Date</p>
            <p className="font-semibold text-gray-800">{dateInfo.formatted}</p>
            <p className={`text-sm font-medium mt-1 ${
              dateInfo.daysUntil <= 14 ? 'text-red-600' :
              dateInfo.daysUntil <= 30 ? 'text-yellow-600' : 'text-green-600'
            }`}>
              {dateInfo.daysUntil} days remaining
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Premium</p>
            <p className="text-2xl font-bold text-gray-800">${policy.premium.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Coverage Amount</p>
            <p className="text-2xl font-bold text-gray-800">${(policy.coverageAmount / 1000000).toFixed(1)}M</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Risk Score</p>
            <p className={`text-2xl font-bold ${
              policy.riskScore >= 80 ? 'text-red-600' :
              policy.riskScore >= 60 ? 'text-yellow-600' : 'text-green-600'
            }`}>
              {policy.riskScore}/100
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {['overview', 'brief', 'email'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab === 'overview' && '📊 Overview'}
                {tab === 'brief' && '📝 AI Renewal Brief'}
                {tab === 'email' && '✉️ Draft Email'}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Policy Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Industry:</span>
                      <span className="font-medium">{policy.industry}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Years with Company:</span>
                      <span className="font-medium">{policy.yearsWithCompany} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Policy Type:</span>
                      <span className="font-medium">{policy.type}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Claims History</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Claims (Last Year):</span>
                      <span className="font-medium">{policy.lastYearClaims}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Claim Amount:</span>
                      <span className="font-medium">${policy.claimAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Loss Ratio:</span>
                      <span className="font-medium">{((policy.claimAmount / policy.premium) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-lg ${
                policy.riskScore >= 80 ? 'bg-red-50 border border-red-200' :
                policy.riskScore >= 60 ? 'bg-yellow-50 border border-yellow-200' :
                'bg-green-50 border border-green-200'
              }`}>
                <h3 className="font-semibold mb-2">Risk Assessment</h3>
                <p className="text-sm">
                  {policy.riskScore >= 80 && 'High risk policy requiring immediate attention and careful review of terms.'}
                  {policy.riskScore >= 60 && policy.riskScore < 80 && 'Moderate risk policy. Standard renewal procedures apply with monitoring.'}
                  {policy.riskScore < 60 && 'Low risk policy. Excellent renewal candidate with strong relationship opportunity.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'brief' && (
            <div className="space-y-4">
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : brief ? (
                <>
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-semibold text-gray-800">AI-Generated Renewal Brief</h3>
                    <button
                      onClick={() => copyToClipboard(JSON.stringify(brief, null, 2), 'Brief')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Copy Brief
                    </button>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">Summary</h4>
                    <p className="text-blue-800">{brief.summary}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Key Points</h4>
                    <ul className="space-y-2">
                      {brief.keyPoints.map((point: string, index: number) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-semibold text-purple-900 mb-2">Recommendation</h4>
                    <p className="text-purple-800">{brief.recommendation}</p>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Market Intelligence</h4>
                    <p className="text-gray-700">{brief.marketIntelligence}</p>
                  </div>
                </>
              ) : (
                <p className="text-gray-500">No brief available</p>
              )}
            </div>
          )}

          {activeTab === 'email' && (
            <div className="space-y-4">
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : email ? (
                <>
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-semibold text-gray-800">AI-Generated Outreach Email</h3>
                    <button
                      onClick={() => copyToClipboard(`Subject: ${email.subject}\n\n${email.body}`, 'Email')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Copy Email
                    </button>
                  </div>

                  <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                      <div className="bg-white border border-gray-300 rounded px-4 py-2">
                        <p className="font-medium text-gray-800">{email.subject}</p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Body</label>
                      <div className="bg-white border border-gray-300 rounded px-4 py-3">
                        <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800 leading-relaxed">
                          {email.body}
                        </pre>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-300">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Tone:</span> {email.tone}
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Suggested Send:</span> {email.suggestedSendDate}
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      💡 This email has been personalized based on the policy's priority level, claims history,
                      and relationship tenure. Review and customize as needed before sending.
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-gray-500">No email draft available</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PolicyDetail;
