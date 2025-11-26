import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  UploadCloud, 
  BarChart3, 
  Settings, 
  LogOut, 
  Code,
  Snowflake,
  Menu,
  X
} from 'lucide-react';
import { TabView } from '@/types';

interface LayoutProps {
  children: React.ReactNode;
  currentTab: TabView;
  onTabChange: (tab: TabView) => void;
  onLogout: () => void;
  user: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentTab, onTabChange, onLogout, user }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ tab, icon: Icon, label }: { tab: TabView; icon: any; label: string }) => (
    <button
      onClick={() => {
        onTabChange(tab);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-colors rounded-lg mb-1
        ${currentTab === tab 
          ? 'bg-blue-50 text-blue-700' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`}
    >
      <Icon className="w-5 h-5 mr-3" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <div className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center">
        <div className="flex items-center text-blue-600 font-bold text-xl">
          <Snowflake className="w-6 h-6 mr-2" />
          SnowCost
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out
        md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center border-b border-gray-100">
            <Snowflake className="w-8 h-8 text-blue-600 mr-2" />
            <span className="text-xl font-bold text-gray-900">SnowCost AI</span>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1">
            <NavItem tab={TabView.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
            <NavItem tab={TabView.UPLOAD} icon={UploadCloud} label="Data Upload" />
            <NavItem tab={TabView.ANALYSIS} icon={BarChart3} label="AI Analysis" />
            <NavItem tab={TabView.SETTINGS} icon={Settings} label="Settings" />
            {/* Backend Code is handled in Cloud Shell now, keeping link for reference */}
            <NavItem tab={TabView.BACKEND_CODE} icon={Code} label="Project Export" />
          </nav>

          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center mb-4 px-4">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold mr-3">
                {user.charAt(0).toUpperCase()}
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">{user}</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto h-[calc(100vh-64px)] md:h-screen">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
