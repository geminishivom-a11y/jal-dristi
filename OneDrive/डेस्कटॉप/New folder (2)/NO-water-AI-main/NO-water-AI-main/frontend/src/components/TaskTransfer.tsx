import React, { useState } from 'react';
import { initiateTaskTransfer, TaskTransferRequest, TaskTransferResponse } from '../api';

const TaskTransfer: React.FC = () => {
  const [sourceDC, setSourceDC] = useState<string>('DC_DEL_01');
  const [taskSize, setTaskSize] = useState<number>(100);
  const [result, setResult] = useState<TaskTransferResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleTransfer = async () => {
    setLoading(true);
    try {
      const request: TaskTransferRequest = {
        source_dc_id: sourceDC,
        task_size: taskSize
      };
      const response = await initiateTaskTransfer(request);
      setResult(response);
    } catch (error) {
      console.error('Error initiating task transfer:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-100 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Automatic Task Transfer</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Source Data Center</label>
        <select
          value={sourceDC}
          onChange={(e) => setSourceDC(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="DC_DEL_01">Delhi (DC_DEL_01)</option>
          <option value="DC_MUM_01">Mumbai (DC_MUM_01)</option>
          <option value="DC_BAN_01">Bangalore (DC_BAN_01)</option>
          <option value="DC_SHI_01">Shimla (DC_SHI_01)</option>
          <option value="DC_CHN_01">Chennai (DC_CHN_01)</option>
        </select>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Task Size</label>
        <input
          type="number"
          value={taskSize}
          onChange={(e) => setTaskSize(Number(e.target.value))}
          className="w-full p-2 border rounded"
          min="1"
          max="1000"
        />
      </div>
      
      <button
        onClick={handleTransfer}
        disabled={loading}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
      >
        {loading ? 'Transferring...' : 'Initiate Task Transfer'}
      </button>
      
      {result && (
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Transfer Recommendation:</h3>
          
          {result.recommended_destination ? (
            <div className="bg-white p-4 border rounded mb-4">
              <p className="font-bold text-lg">Recommended Destination: {result.recommended_destination.name}</p>
              <p>Score: {result.recommended_destination.score.toFixed(2)}</p>
              <p>Water Stress: {result.recommended_destination.water_stress}/10</p>
              <p>Avg Temp: {result.recommended_destination.avg_temp}°C</p>
              <p>Available Capacity: {result.recommended_destination.available_capacity}</p>
            </div>
          ) : (
            <div className="bg-yellow-100 p-4 border rounded mb-4">
              <p>No suitable destination found for this task size.</p>
            </div>
          )}
          
          <div className="bg-white p-4 border rounded">
            <h4 className="font-semibold mb-2">AI Explanation:</h4>
            <p>{result.explanation}</p>
          </div>
          
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Top Recommendations:</h4>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Water Stress</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Capacity</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {result.recommendations.slice(0, 3).map((rec, index) => (
                  <tr key={index}>
                    <td className="px-4 py-2 whitespace-nowrap">{rec.name}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{rec.score.toFixed(2)}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{rec.water_stress}/10</td>
                    <td className="px-4 py-2 whitespace-nowrap">{rec.available_capacity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskTransfer;