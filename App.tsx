import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import PolicyList from './components/PolicyList';
import PolicyDetail from './components/PolicyDetail';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => setDashboardData(data))
      .catch(err => console.error('Error fetching dashboard:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div>
                <h1 className="text-2xl font-bold">Broker Copilot</h1>
                <p className="text-sm text-blue-100">AI-Powered Renewal Automation</p>
              </div>
            </div>
            <nav className="flex space-x-2">
              <button
                onClick={() => setActiveView('dashboard')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'dashboard' ? 'bg-white text-blue-600' : 'bg-blue-700 hover:bg-blue-600'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveView('policies')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'policies' ? 'bg-white text-blue-600' : 'bg-blue-700 hover:bg-blue-600'
                }`}
              >
                Policies
              </button>
              <button
                onClick={() => setActiveView('chat')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'chat' ? 'bg-white text-blue-600' : 'bg-blue-700 hover:bg-blue-600'
                }`}
              >
                Ask AI
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeView === 'dashboard' && <Dashboard data={dashboardData} />}
        {activeView === 'policies' && (
          <PolicyList
            onSelectPolicy={(policy) => {
              setSelectedPolicy(policy);
              setActiveView('detail');
            }}
          />
        )}
        {activeView === 'detail' && selectedPolicy && (
          <PolicyDetail
            policy={selectedPolicy}
            onBack={() => setActiveView('policies')}
          />
        )}
        {activeView === 'chat' && <ChatInterface />}
      </main>
    </div>
  );
};

export default App;