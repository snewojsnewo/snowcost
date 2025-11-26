import React, { useState, useEffect } from 'react';
import { Save, Server, Link, CheckCircle2, Wifi, AlertTriangle } from 'lucide-react';

export const Settings: React.FC = () => {
  const [backendUrl, setBackendUrl] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [snowflakeAccount, setSnowflakeAccount] = useState('');
  const [snowflakeUser, setSnowflakeUser] = useState('');
  const [snowflakeWarehouse, setSnowflakeWarehouse] = useState('');

  const [saved, setSaved] = useState(false);
  const [testStatus, setTestStatus] = useState<'IDLE' | 'TESTING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [testMessage, setTestMessage] = useState('');

  useEffect(() => {
    const storedUrl = localStorage.getItem('snowcost_backend_url');
    if (storedUrl) setBackendUrl(storedUrl);
    
    const storedKey = localStorage.getItem('snowcost_api_key');
    if (storedKey) setApiKey(storedKey);

    const storedAccount = localStorage.getItem('snowcost_snowflake_account');
    if (storedAccount) setSnowflakeAccount(storedAccount);

    const storedUser = localStorage.getItem('snowcost_snowflake_user');
    if (storedUser) setSnowflakeUser(storedUser);

    const storedWarehouse = localStorage.getItem('snowcost_snowflake_warehouse');
    if (storedWarehouse) setSnowflakeWarehouse(storedWarehouse);
  }, []);

  const handleSave = () => {
    let cleanUrl: string = backendUrl.trim().replace(/\/$/, '');
    cleanUrl = cleanUrl.replace(/\/health$/, '');
    
    localStorage.setItem('snowcost_backend_url', cleanUrl);
    setBackendUrl(cleanUrl);
    
    localStorage.setItem('snowcost_api_key', apiKey);
    
    localStorage.setItem('snowcost_snowflake_account', snowflakeAccount);
    localStorage.setItem('snowcost_snowflake_user', snowflakeUser);
    localStorage.setItem('snowcost_snowflake_warehouse', snowflakeWarehouse);
    
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const testConnection = async () => {
    if (!backendUrl) return;
    setTestStatus('TESTING');
    setTestMessage('');
    
    let cleanUrl = backendUrl.trim().replace(/\/$/, '');
    cleanUrl = cleanUrl.replace(/\/health$/, '');

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(`${cleanUrl}/health`, { 
          signal: controller.signal,
          mode: 'cors' 
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        setTestStatus('SUCCESS');
        setTestMessage('Connection successful!');
      } else {
        setTestStatus('ERROR');
        setTestMessage(`Server returned ${response.status} ${response.statusText}`);
      }
    } catch (error: any) {
      setTestStatus('ERROR');
      if (error.name === 'AbortError') {
        setTestMessage('Connection timed out. Server might be down or unreachable.');
      } else {
        setTestMessage('Network error. Check if URL is correct and server is running.');
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
       <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage Snowflake connections and Backend Integration.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm ring-1 ring-blue-100">
        <div className="flex items-center mb-4">
             <div className="p-2 bg-blue-100 rounded-lg mr-3">
               <Server className="w-5 h-5 text-blue-600" />
             </div>
             <h2 className="text-lg font-semibold text-gray-900">Backend Service Integration</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm text-gray-600 mb-4">
            Connect your local or cloud-hosted Python backend to enable full processing capabilities.
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Backend API URL</label>
            <div className="flex gap-2">
                <div className="relative flex-1">
                    <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input 
                      type="text" 
                      value={backendUrl}
                      onChange={(e) => setBackendUrl(e.target.value)}
                      placeholder="https://8080-cs-....cloudshell.dev" 
                      className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
                <button
                    onClick={testConnection}
                    disabled={!backendUrl || testStatus === 'TESTING'}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium text-sm transition-colors flex items-center"
                >
                    {testStatus === 'TESTING' ? (
                        <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <Wifi className="w-4 h-4" />
                    )}
                </button>
            </div>
            
            {testStatus === 'SUCCESS' && (
                <p className="text-xs text-green-600 mt-2 flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> {testMessage}
                </p>
            )}
            {testStatus === 'ERROR' && (
                <p className="text-xs text-red-600 mt-2 flex items-center">
                    <AlertTriangle className="w-3 h-3 mr-1" /> {testMessage}
                </p>
            )}
            
            <p className="text-xs text-gray-500 mt-1">
              Enter the base URL of your running service (without /health).
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Snowflake Connection</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Account URL</label>
            <input 
              type="text"
              value={snowflakeAccount}
              onChange={(e) => setSnowflakeAccount(e.target.value)}
              placeholder="xy12345.us-east-1.snowflakecomputing.com" 
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input 
                type="text"
                value={snowflakeUser}
                onChange={(e) => setSnowflakeUser(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse</label>
              <input 
                type="text"
                value={snowflakeWarehouse}
                onChange={(e) => setSnowflakeWarehouse(e.target.value)}
                placeholder="COMPUTE_WH" 
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Client-Side Demo Config</h2>
        <div className="space-y-4">
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gemini API Key (Optional)</label>
            <input 
              type="password" 
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Use this if Backend URL is not set" 
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button 
            onClick={handleSave}
            className={`flex items-center px-6 py-2.5 rounded-lg text-sm font-medium text-white transition-all
              ${saved ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}
            `}
        >
            {saved ? (
                <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Settings Saved
                </>
            ) : (
                <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Connection
                </>
            )}
        </button>
      </div>
    </div>
  );
};
