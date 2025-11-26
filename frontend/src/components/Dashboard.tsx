import React from 'react';
import { AnalysisResult } from '@/types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, AlertTriangle, DollarSign, Activity, Snowflake, BarChart3 } from 'lucide-react';

interface DashboardProps {
  data: AnalysisResult | null;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-gray-500 bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
          <BarChart3 className="w-8 h-8 text-blue-500" />
        </div>
        <h3 className="text-lg font-medium text-gray-900">No Analysis Data Available</h3>
        <p className="text-sm mt-2 max-w-md text-center">
          Upload your Snowflake Query History or Warehouse Metering logs in the "Data Upload" tab to generate insights.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cost Overview</h1>
          <p className="text-gray-500 mt-1">Real-time analysis of your Snowflake spend.</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-full text-blue-700 text-sm font-medium">
          <Activity className="w-4 h-4" />
          <span>Last Updated: Just now</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Total Spend (Mo)</h3>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900">${data.totalCost.toLocaleString()}</div>
          <p className="text-xs text-green-600 mt-1 flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" /> +2.4% from last month
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Forecasted Spend</h3>
            <Activity className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900">${data.projectedCost.toLocaleString()}</div>
          <p className="text-xs text-gray-500 mt-1">Based on current run rate</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Inefficiency Score</h3>
            <AlertTriangle className="w-5 h-5 text-orange-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{data.inefficiencyScore}/100</div>
          <p className="text-xs text-orange-600 mt-1">12 optimization opportunities</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Top Driver</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-lg font-bold text-gray-900 truncate">{data.topDrivers[0]?.name || 'N/A'}</div>
          <p className="text-xs text-gray-500 mt-1">{(data.topDrivers[0]?.percentage || 0).toFixed(1)}% of total spend</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-80">
          <h3 className="text-base font-semibold text-gray-900 mb-6">Daily Credit Consumption</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.dailyCosts}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="credits" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-80">
          <h3 className="text-base font-semibold text-gray-900 mb-6">Spend Trend</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.dailyCosts}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{fontSize: 12}} />
              <YAxis tick={{fontSize: 12}} />
              <Tooltip />
              <Line type="monotone" dataKey="cost" stroke="#8b5cf6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm lg:col-span-1 h-80">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Cost Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.topDrivers}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="cost"
              >
                {data.topDrivers.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {data.topDrivers.slice(0, 3).map((driver, idx) => (
              <div key={idx} className="flex items-center text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                {driver.name}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm lg:col-span-2">
           <h3 className="text-base font-semibold text-gray-900 mb-4">AI Insight</h3>
           <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 flex items-start gap-3">
             <div className="mt-1">
                <Snowflake className="w-5 h-5 text-indigo-600" />
             </div>
             <div>
               <h4 className="text-indigo-900 font-medium">Gemini Summary</h4>
               <p className="text-indigo-800 text-sm mt-1">
                 Based on the analysis, your primary cost driver is <span className="font-bold">{data.topDrivers[0]?.name}</span>. 
                 The inefficiency score of {data.inefficiencyScore} suggests significant room for optimization, particularly in warehouse sizing 
                 during off-peak hours. See the Analysis tab for detailed recommendations.
               </p>
             </div>
           </div>
        </div>
       </div>
    </div>
  );
};
