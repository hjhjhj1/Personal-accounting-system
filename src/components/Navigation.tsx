import React from 'react';

type TabType = 'add' | 'list' | 'stats';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'add' as TabType, icon: '➕', label: '记账' },
    { id: 'list' as TabType, icon: '📋', label: '流水' },
    { id: 'stats' as TabType, icon: '📊', label: '统计' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg z-50">
      <div className="max-w-lg mx-auto">
        <div className="flex justify-around">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 py-4 flex flex-col items-center justify-center transition-all ${activeTab === tab.id ? 'text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            >
              <span className="text-2xl mb-1">{tab.icon}</span>
              <span className="text-sm font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 w-12 h-1 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
