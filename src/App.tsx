import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './components/Dashboard';
import { Tracker } from './components/Tracker';
import { Pomodoro } from './components/Pomodoro';
import { Topics } from './components/Topics';
import { useAuth } from './contexts/AuthContext';
import { ExamSelection } from './components/ExamSelection';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user, selectedExam } = useAuth();

  if (user && !selectedExam) {
    return <ExamSelection />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'tracker':
        return <Tracker />;
      case 'topics':
        return <Topics />;
      case 'pomodoro':
        return <Pomodoro />;
      default:
        return <div>Sayfa Bulunamadı</div>;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

