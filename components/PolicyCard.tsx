import React from 'react';
import { Policy, PriorityLevel } from '../types';

interface PolicyCardProps {
  policy: Policy;
  onSelect: (policy: Policy) => void;
  isSelected?: boolean;
}

const PolicyCard: React.FC<PolicyCardProps> = ({ policy, onSelect, isSelected }) => {
  const getPriorityColor = (priority: PriorityLevel) => {
    switch (priority) {
      case PriorityLevel.CRITICAL:
        return 'bg-red-100 text-red-800 border-red-300';
      case PriorityLevel.HIGH:
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case PriorityLevel.MEDIUM:
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case PriorityLevel.LOW:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getDaysUntilExpiry = () => {
    const today = new Date();
    const expiry = new Date(policy.expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilExpiry = getDaysUntilExpiry();

  return (
    <div
      onClick={() => onSelect(policy)}
      className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer border-2 ${
        isSelected ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'
      }`}
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900">{policy.clientName}</h3>
            <p className="text-sm text-gray-600">{policy.policyType}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(policy.priority)}`}>
            {policy.priority}
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Policy #:</span>
            <span className="font-mono text-gray-900">{policy.policyNumber}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Premium:</span>
            <span className="font-semibold text-gray-900">${policy.premium.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Carrier:</span>
            <span className="text-gray-900">{policy.carrier}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Expires:</span>
            <span className={`font-semibold ${daysUntilExpiry < 30 ? 'text-red-600' : 'text-gray-900'}`}>
              {policy.expiryDate} ({daysUntilExpiry}d)
            </span>
          </div>
        </div>

        <div className="flex gap-2 pt-3 border-t border-gray-200">
          <div className="flex-1 text-center">
            <p className="text-xs text-gray-600">Claims</p>
            <p className="text-lg font-bold text-gray-900">{policy.claimsHistory}</p>
          </div>
          <div className="flex-1 text-center border-l border-gray-200">
            <p className="text-xs text-gray-600">Years</p>
            <p className="text-lg font-bold text-gray-900">{policy.yearsWithClient}</p>
          </div>
          <div className="flex-1 text-center border-l border-gray-200">
            <p className="text-xs text-gray-600">Coverage</p>
            <p className="text-sm font-bold text-gray-900">${(policy.coverageAmount / 1000000).toFixed(1)}M</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolicyCard;
