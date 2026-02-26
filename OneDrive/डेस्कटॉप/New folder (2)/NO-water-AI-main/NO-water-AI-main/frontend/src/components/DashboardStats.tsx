import React, { useEffect, useState } from 'react';
import { getDashboardDataExtended } from '../api';

interface DashboardData {
  vuln_score: string;
  aqi: number;
  cooling: number;
  ml_model_loaded: boolean;
  gemini_api_ready: boolean;
  task_transfer_available: boolean;
  model_prediction?: number;
  water_conservation_score?: number;
  model_prediction_error?: string;
}

const DashboardStats: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDashboardDataExtended();
        setData(result);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="p-6 bg-gray-100 rounded-lg shadow-md">Loading dashboard data...</div>;
  }

  if (!data) {
    return <div className="p-6 bg-gray-100 rounded-lg shadow-md">Failed to load dashboard data.</div>;
  }

  return (
    <div className="p-6 bg-gray-100 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">System Status Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border">
          <h3 className="font-semibold">Vulnerability Score</h3>
          <p className="text-2xl">{data.vuln_score}</p>
        </div>
        
        <div className="bg-white p-4 rounded-lg border">
          <h3 className="font-semibold">Air Quality Index</h3>
          <p className="text-2xl">{data.aqi}</p>
        </div>
        
        <div className="bg-white p-4 rounded-lg border">
          <h3 className="font-semibold">Cooling Efficiency</h3>
          <p className="text-2xl">{data.cooling}</p>
        </div>
        
        <div className={`bg-white p-4 rounded-lg border ${data.ml_model_loaded ? 'border-green-500' : 'border-red-500'}`}>
          <h3 className="font-semibold">ML Model Status</h3>
          <p className={data.ml_model_loaded ? 'text-green-600' : 'text-red-600'}>
            {data.ml_model_loaded ? 'LOADED' : 'NOT LOADED'}
          </p>
        </div>
        
        <div className={`bg-white p-4 rounded-lg border ${data.gemini_api_ready ? 'border-green-500' : 'border-red-500'}`}>
          <h3 className="font-semibold">Gemini API Status</h3>
          <p className={data.gemini_api_ready ? 'text-green-600' : 'text-red-600'}>
            {data.gemini_api_ready ? 'READY' : 'NOT CONFIGURED'}
          </p>
        </div>
        
        <div className={`bg-white p-4 rounded-lg border ${data.task_transfer_available ? 'border-green-500' : 'border-yellow-500'}`}>
          <h3 className="font-semibold">Task Transfer</h3>
          <p className={data.task_transfer_available ? 'text-green-600' : 'text-yellow-600'}>
            {data.task_transfer_available ? 'AVAILABLE' : 'LIMITED'}
          </p>
        </div>
      </div>
      
      {data.model_prediction !== undefined && (
        <div className="bg-white p-4 rounded-lg border mb-4">
          <h3 className="font-semibold">ML Model Prediction</h3>
          <p className="text-xl">{data.model_prediction?.toFixed(2)}</p>
        </div>
      )}
      
      {data.water_conservation_score !== undefined && (
        <div className="bg-white p-4 rounded-lg border">
          <h3 className="font-semibold">Water Conservation Score</h3>
          <div className="flex items-center mt-2">
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-blue-600 h-4 rounded-full" 
                style={{ width: `${(data.water_conservation_score / 10) * 100}%` }}
              ></div>
            </div>
            <span className="ml-2 font-bold">{data.water_conservation_score.toFixed(1)}/10.0</span>
          </div>
          <p className="mt-2">
            {data.water_conservation_score > 7 ? 'Excellent water conservation' :
             data.water_conservation_score > 5 ? 'Good water conservation' :
             data.water_conservation_score > 3 ? 'Moderate water conservation' : 'Poor water conservation'}
          </p>
        </div>
      )}
      
      {data.model_prediction_error && (
        <div className="bg-red-100 p-4 rounded-lg border border-red-300 mt-4">
          <h3 className="font-semibold text-red-800">Model Error</h3>
          <p className="text-red-700">{data.model_prediction_error}</p>
        </div>
      )}
    </div>
  );
};

export default DashboardStats;