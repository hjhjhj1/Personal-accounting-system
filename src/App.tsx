import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Navigation from './components/Navigation';
import AddTransaction from './components/AddTransaction';
import TransactionList from './components/TransactionList';
import Statistics from './components/Statistics';

type TabType = 'add' | 'list' | 'stats';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('add');

  const getTitle = () => {
    switch (activeTab) {
      case 'add': return '记账';
      case 'list': return '流水';
      case 'stats': return '统计';
      default: return '个人记账';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'add': return <AddTransaction />;
      case 'list': return <TransactionList />;
      case 'stats': return <Statistics />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col w-full max-w-md mx-auto shadow-2xl">
      <Header title={getTitle()} />
      
      <main className="flex-1 w-full px-4 py-6 pb-28">
        {renderContent()}
      </main>
      
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
