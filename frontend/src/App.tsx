import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { UploadZone } from './components/UploadZone';
import { AnalysisReport } from './components/AnalysisReport';
import { Settings } from './components/Settings';
import { BackendGenerator } from './components/BackendGenerator';
import { TabView, AnalysisResult } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState('');
  const [currentTab, setCurrentTab] = useState<TabView>(TabView.DASHBOARD);
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);

  const handleLogin = (username: string) => {
    setUser(username);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser('');
    setAnalysisData(null);
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisData(result);
    setCurrentTab(TabView.ANALYSIS);
  };

  // if (!isAuthenticated) {
  //   return <Login onLogin={handleLogin} />;
  // }

  return (
    <Layout 
      currentTab={currentTab} 
      onTabChange={setCurrentTab} 
      onLogout={handleLogout}
      user={user}
    >
      {currentTab === TabView.DASHBOARD && <Dashboard data={analysisData} />}
      {currentTab === TabView.UPLOAD && <UploadZone onAnalysisComplete={handleAnalysisComplete} />}
      {currentTab === TabView.ANALYSIS && <AnalysisReport data={analysisData} isLoading={false} />}
      {currentTab === TabView.SETTINGS && <Settings />}
      {currentTab === TabView.BACKEND_CODE && <BackendGenerator />}
    </Layout>
  );
};

export default App;
