import React from 'react';
import { AnalysisResult, Recommendation } from '@/types';
import { AlertCircle, CheckCircle2, TrendingDown, ArrowRight, Zap } from 'lucide-react';

interface AnalysisReportProps {
  data: AnalysisResult | null;
  isLoading: boolean;
}

export const AnalysisReport: React.FC<AnalysisReportProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <h3 className="text-lg font-medium text-gray-900">Gemini is analyzing your Snowflake usage...</h3>
        <p className="text-sm text-gray-500">Detecting anomalies and generating recommendations.</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center p-12 bg-white rounded-xl border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">No Analysis Generated</h3>
        <p className="text-gray-500 mt-2">Please upload data to begin analysis.</p>
      </div>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'HIGH': return 'bg-red-50 text-red-700 border-red-200';
      case 'MEDIUM': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'LOW': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Recommendations</h1>
        <p className="text-gray-500 mt-1">Powered by Vertex AI (Gemini 3)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Summary Box */}
         <div className="col-span-1 md:col-span-3 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl p-6 text-white shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold mb-2 flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  Optimization Opportunity
                </h2>
                <p className="text-indigo-100 max-w-2xl">
                  Gemini has identified {data.recommendations.length} actionable items that could save approximately 
                  <span className="font-bold text-white ml-1">
                    {data.recommendations.reduce((acc, r) => acc + (parseInt(r.potentialSavings.replace(/[^0-9]/g, '')) || 0), 0) > 0 
                      ? `${data.recommendations.reduce((acc, r) => acc + (parseInt(r.potentialSavings.replace(/[^0-9]/g, '')) || 0), 0)}/mo`
                      : 'significant costs'}
                  </span>.
                </p>
              </div>
              <div className="hidden md:block">
                 <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
                   <div className="text-sm text-indigo-100">Inefficiency Score</div>
                   <div className="text-3xl font-bold">{data.inefficiencyScore}</div>
                 </div>
              </div>
            </div>
         </div>
      </div>

      <div className="space-y-4">
        {data.recommendations.map((rec) => (
          <div key={rec.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getSeverityColor(rec.severity)}`}>
                    {rec.severity}
                  </span>
                  <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{rec.category}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{rec.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{rec.description}</p>
              </div>
              
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between min-w-[140px] border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-1">Potential Savings</p>
                  <p className="text-xl font-bold text-green-600 flex items-center justify-end">
                     {rec.potentialSavings}
                  </p>
                </div>
                <button className="mt-0 md:mt-4 text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center">
                  Apply Fix <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
