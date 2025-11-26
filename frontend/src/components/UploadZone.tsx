import React, { useState } from 'react';
import { UploadCloud, FileText, X, Check, Server, Globe, AlertTriangle } from 'lucide-react';
import { analyzeCostData } from '../services/geminiService';
import { uploadQueryHistory } from '../services/apiService'; // Import the new service
import { AnalysisResult, AppStatus } from '@/types';

interface UploadZoneProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onAnalysisComplete }) => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string>('');
  const [warning, setWarning] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);

  // Use the Vite environment variable to determine if the backend is configured
  const isBackendConfigured = !!import.meta.env.VITE_API_BASE_URL;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (uploadedFile: File) => {
    if (uploadedFile.type !== 'text/csv' && !uploadedFile.name.endsWith('.csv')) {
      setError('Please upload a valid CSV file.');
      return;
    }
    setError('');
    setWarning('');
    setFile(uploadedFile);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setStatus(AppStatus.ANALYZING);
    setError('');
    setWarning('');

    try {
      if (isBackendConfigured) {
        // Use the new apiService to handle the upload
        const result = await uploadQueryHistory(file);
        
        // Assuming the backend returns a structure compatible with AnalysisResult
        const safeResult: AnalysisResult = {
          totalCost: result.totalCost || 0,
          projectedCost: result.projectedCost || 0,
          inefficiencyScore: result.inefficiencyScore || 50,
          topDrivers: result.topDrivers || [],
          recommendations: result.recommendations || [],
          dailyCosts: result.dailyCosts || []
        };
        onAnalysisComplete(safeResult);
      } else {
        // Fallback to client-side analysis if the backend URL is not configured
        setWarning('Backend not configured. Falling back to client-side analysis.');
        const text = await file.text();
        const result = await analyzeCostData(text, "Snowflake Query History Export");
        onAnalysisComplete(result);
      }
      setStatus(AppStatus.COMPLETE); // This should be inside the try block

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Analysis failed. Ensure your API Key or Backend URL is correct.');
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Upload Data</h1>
        <p className="text-gray-500 mt-1">Upload your Snowflake <code>QUERY_HISTORY</code> or <code>WAREHOUSE_METERING_HISTORY</code> export.</p>
      </div>

      <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm">
         <span className="text-gray-600">Analysis Mode:</span>
         {isBackendConfigured ? (
             <span className="flex items-center text-green-700 font-medium bg-green-100 px-3 py-1 rounded-full">
                <Server className="w-3 h-3 mr-2" />
                Connected to Backend
             </span>
         ) : (
             <span className="flex items-center text-blue-700 font-medium bg-blue-100 px-3 py-1 rounded-full">
                <Globe className="w-3 h-3 mr-2" />
                Client-Side Demo
             </span>
         )}
      </div>

      {warning && (
        <div className="bg-orange-50 border border-orange-200 text-orange-800 px-4 py-3 rounded-lg text-sm flex items-start">
           <AlertTriangle className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
           {warning}
        </div>
      )}

      <div 
        className={`
          relative border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all
          ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white hover:border-gray-400'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleChange}
          accept=".csv"
        />
        
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-blue-600">
           <UploadCloud className="w-8 h-8" />
        </div>
        
        <p className="text-lg font-medium text-gray-900 mb-1">Click to upload or drag and drop</p>
        <p className="text-sm text-gray-500">CSV files only (Max 10MB)</p>
      </div>

      {file && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg mr-3">
              <FileText className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
            </div>
          </div>
          <button onClick={() => setFile(null)} className="text-gray-400 hover:text-red-500">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <button
        onClick={handleAnalyze}
        disabled={!file || status === AppStatus.ANALYZING}
        className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-all
          ${!file || status === AppStatus.ANALYZING 
            ? 'bg-gray-300 cursor-not-allowed' 
            : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
          }
        `}
      >
        {status === AppStatus.ANALYZING ? (
          <span className="flex items-center justify-center">
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></span>
            {isBackendConfigured ? 'Processing...' : 'Analyzing with Gemini...'}
          </span>
        ) : (
          'Run Cost Analysis'
        )}
      </button>
    </div>
  );
};
