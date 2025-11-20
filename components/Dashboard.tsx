import React, { useMemo } from 'react';
import { Policy, PolicyStatus } from '../types';

interface DashboardProps {
  policies: Policy[];
}

const Dashboard: React.FC<DashboardProps> = ({ policies }) => {
  const metrics = useMemo(() => {
    const expiringSoon = policies.filter(p => p.status === PolicyStatus.EXPIRING_SOON).length;
    const totalPremium = policies.reduce((sum, p) => sum + p.premium, 0);
    const atRiskPremium = policies
      .filter(p => p.status === PolicyStatus.EXPIRING_SOON)
      .reduce((sum, p) => sum + p.premium, 0);
    const avgClaimsRatio = policies.reduce((sum, p) => sum + p.claimsHistory, 0) / policies.length;

    return {
      totalPolicies: policies.length,
      expiringSoon,
      totalPremium,
      atRiskPremium,
      avgClaimsRatio: avgClaimsRatio.toFixed(1),
    };
  }, [policies]);

  const priorityBreakdown = useMemo(() => {
    const breakdown = {
      Critical: 0,
      High: 0,
      Medium: 0,
      Low: 0,
    };
    policies.forEach(p => {
      breakdown[p.priority]++;
    });
    return breakdown;
  }, [policies]);

  const MetricCard: React.FC<{ title: string; value: string | number; subtitle?: string; icon: string; color: string }> = ({
    title,
    value,
    subtitle,
    icon,
    color,
  }) => (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className="text-5xl opacity-20">{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Overview of your renewal pipeline and key metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Policies"
            value={metrics.totalPolicies}
            icon="📋"
            color="border-blue-500"
          />
          <MetricCard
            title="Expiring Soon"
            value={metrics.expiringSoon}
            subtitle="Next 90 days"
            icon="⏰"
            color="border-orange-500"
          />
          <MetricCard
            title="Total Premium"
            value={`$${(metrics.totalPremium / 1000).toFixed(0)}K`}
            icon="💰"
            color="border-green-500"
          />
          <MetricCard
            title="At Risk Premium"
            value={`$${(metrics.atRiskPremium / 1000).toFixed(0)}K`}
            subtitle="Needs attention"
            icon="⚠️"
            color="border-red-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Priority Breakdown</h2>
            <div className="space-y-3">
              {Object.entries(priorityBreakdown).map(([priority, count]) => {
                const colors = {
                  Critical: 'bg-red-500',
                  High: 'bg-orange-500',
                  Medium: 'bg-yellow-500',
                  Low: 'bg-green-500',
                };
                const percentage = ((count / metrics.totalPolicies) * 100).toFixed(0);
                return (
                  <div key={priority}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{priority}</span>
                      <span className="text-sm text-gray-600">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${colors[priority as keyof typeof colors]}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <span>📊</span>
                <span>View Renewal Pipeline</span>
              </button>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <span>✉️</span>
                <span>Draft Renewal Emails</span>
              </button>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <span>📝</span>
                <span>Generate Renewal Briefs</span>
              </button>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                <span>💬</span>
                <span>Ask AI Assistant</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">💡</div>
            <div>
              <h3 className="text-lg font-bold text-blue-900 mb-2">AI-Powered Insights</h3>
              <p className="text-blue-800">
                Your renewal pipeline shows <strong>{metrics.expiringSoon} policies</strong> expiring soon with{' '}
                <strong>${(metrics.atRiskPremium / 1000).toFixed(0)}K</strong> in premium at risk. 
                Focus on <strong>{priorityBreakdown.Critical} critical</strong> and{' '}
                <strong>{priorityBreakdown.High} high-priority</strong> renewals first for maximum retention impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
