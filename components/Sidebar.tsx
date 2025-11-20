import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: '📊' },
    { id: 'pipeline' as ViewType, label: 'Renewal Pipeline', icon: '📋' },
    { id: 'email' as ViewType, label: 'Email Drafter', icon: '✉️' },
    { id: 'qa' as ViewType, label: 'Q&A Assistant', icon: '💬' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white h-screen flex flex-col shadow-xl">
      <div className="p-6 border-b border-blue-700">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-3xl">🛡️</span>
          <span>Broker Copilot</span>
        </h1>
        <p className="text-blue-200 text-sm mt-1">AI-Powered Renewals</p>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                  currentView === item.id
                    ? 'bg-blue-600 shadow-lg transform scale-105'
                    : 'hover:bg-blue-700/50'
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-blue-700">
        <div className="bg-blue-700/50 rounded-lg p-3 text-sm">
          <p className="font-semibold mb-1">💡 Pro Tip</p>
          <p className="text-blue-200 text-xs">
            Use AI-generated briefs to save time and ensure consistency across renewals.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
