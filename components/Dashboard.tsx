import React from 'react';

interface DashboardProps {
  data: {
    totalPolicies: number;
    urgentCount: number;
    mediumCount: number;
    lowCount: number;
    totalPremium: number;
    avgRiskScore: number;
    totalClaims: number;
    renewalsNext30Days: number;
  } | null;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  if (!data) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const StatCard = ({ title, value, subtitle, icon, color }: any) => (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className="text-4xl opacity-20">{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Renewal Pipeline Overview</h2>
        <p className="text-gray-600">Real-time insights into your renewal portfolio</p>
      </div>

      {/* Priority Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Urgent Priority"
          value={data.urgentCount}
          subtitle="Require immediate attention"
          icon="🚨"
          color="border-red-500"
        />
        <StatCard
          title="Medium Priority"
          value={data.mediumCount}
          subtitle="Standard renewal timeline"
          icon="⚡"
          color="border-yellow-500"
        />
        <StatCard
          title="Low Priority"
          value={data.lowCount}
          subtitle="On track for renewal"
          icon="✓"
          color="border-green-500"
        />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Premium"
          value={`$${(data.totalPremium / 1000).toFixed(0)}K`}
          subtitle={`${data.totalPolicies} active policies`}
          icon="💰"
          color="border-blue-500"
        />
        <StatCard
          title="Renewals (30 Days)"
          value={data.renewalsNext30Days}
          subtitle="Upcoming this month"
          icon="📅"
          color="border-purple-500"
        />
        <StatCard
          title="Avg Risk Score"
          value={data.avgRiskScore}
          subtitle="Out of 100"
          icon="📊"
          color="border-orange-500"
        />
        <StatCard
          title="Total Claims (YTD)"
          value={data.totalClaims}
          subtitle="Across all policies"
          icon="📋"
          color="border-indigo-500"
        />
      </div>

      {/* AI Features Highlight */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">AI-Powered Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="text-3xl mb-2">🤖</div>
            <h4 className="font-semibold mb-2">Smart Prioritization</h4>
            <p className="text-sm text-blue-100">
              Automatically ranks policies by risk score, renewal date, and claim history
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="text-3xl mb-2">📝</div>
            <h4 className="font-semibold mb-2">Auto Brief Generation</h4>
            <p className="text-sm text-blue-100">
              Generates comprehensive renewal briefs with key insights and recommendations
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <div className="text-3xl mb-2">✉️</div>
            <h4 className="font-semibold mb-2">Email Drafting</h4>
            <p className="text-sm text-blue-100">
              Creates personalized outreach emails tailored to each client's situation
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="flex items-center justify-center space-x-2 bg-red-50 hover:bg-red-100 text-red-700 font-medium py-3 px-4 rounded-lg transition-colors">
            <span>🚨</span>
            <span>Review {data.urgentCount} Urgent Renewals</span>
          </button>
          <button className="flex items-center justify-center space-x-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-3 px-4 rounded-lg transition-colors">
            <span>📊</span>
            <span>Generate Pipeline Report</span>
          </button>
          <button className="flex items-center justify-center space-x-2 bg-green-50 hover:bg-green-100 text-green-700 font-medium py-3 px-4 rounded-lg transition-colors">
            <span>✉️</span>
            <span>Bulk Email Drafting</span>
          </button>
          <button className="flex items-center justify-center space-x-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-medium py-3 px-4 rounded-lg transition-colors">
            <span>💬</span>
            <span>Ask AI Assistant</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
