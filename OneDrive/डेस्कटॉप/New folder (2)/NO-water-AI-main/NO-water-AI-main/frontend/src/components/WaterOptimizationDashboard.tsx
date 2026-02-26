import React, { useState, useEffect } from 'react';

const WaterOptimizationDashboard = () => {
  const [systemData, setSystemData] = useState({
    waterScore: 7.2,
    chipTemp: 68,
    serverLoad: 75,
    coolingEfficiency: 88,
    waterUsage: 1250,
    energyRecovered: 850,
    householdsBenefited: 1200
  });

  const [recommendations, setRecommendations] = useState([
    "✅ Optimal water conservation conditions",
    "💡 Consider increasing renewable energy to 85%",
    "🔧 Scheduled maintenance recommended for cooling system"
  ]);

  const [coolingData, setCoolingData] = useState({
    method: "Hybrid Liquid Cooling",
    efficiency: 92,
    waterSavings: 35,
    tempReduction: 28
  });

  const [heatRecovery, setHeatRecovery] = useState({
    wasteHeat: 1500,
    waterHeating: 650,
    spaceHeating: 320,
    industrial: 210
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemData(prev => ({
        ...prev,
        waterScore: Math.min(10, Math.max(0, prev.waterScore + (Math.random() - 0.5) * 0.2)),
        chipTemp: Math.min(85, Math.max(45, prev.chipTemp + (Math.random() - 0.5) * 2)),
        serverLoad: Math.min(100, Math.max(20, prev.serverLoad + (Math.random() - 0.5) * 3))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (score) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getGaugePercentage = (value, max = 100) => {
    return (value / max) * 100;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              AQUA OPTIMA
            </h1>
            <p className="text-cyan-300 mt-2">AI-Powered Water Conservation for Data Centers</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-green-400">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">SYSTEM ONLINE</span>
            </div>
            <span className="text-cyan-400 cursor-pointer hover:text-cyan-300 transition-colors">🔄</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-700/30 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-cyan-300 text-sm font-medium">WATER SCORE</h3>
              <span className="text-cyan-400">💧</span>
            </div>
            <div className={`text-2xl font-bold ${getStatusColor(systemData.waterScore)}`}>
              {systemData.waterScore.toFixed(1)}/10
            </div>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm border border-red-700/30 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-red-300 text-sm font-medium">CHIP TEMP</h3>
              <span className="text-red-400">🌡️</span>
            </div>
            <div className="text-2xl font-bold text-red-400">
              {systemData.chipTemp}°C
            </div>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm border border-yellow-700/30 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-yellow-300 text-sm font-medium">SERVER LOAD</h3>
              <span className="text-yellow-400">⚡</span>
            </div>
            <div className="text-2xl font-bold text-yellow-400">
              {systemData.serverLoad}%
            </div>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm border border-green-700/30 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-green-300 text-sm font-medium">COOLING EFF</h3>
              <span className="text-green-400">🖥️</span>
            </div>
            <div className="text-2xl font-bold text-green-400">
              {systemData.coolingEfficiency}%
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Cooling System Diagram */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-700/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-cyan-300 flex items-center gap-2">
                <span className="text-2xl">🖥️</span>
                ADVANCED CHIP COOLING SYSTEM
              </h2>
            </div>
            
            <div className="relative">
              {/* System Diagram */}
              <div className="bg-slate-900/50 rounded-lg p-6 mb-4">
                <div className="flex flex-col items-center">
                  {/* Heat Generation */}
                  <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 mb-4 w-full">
                    <div className="text-center text-red-300 font-medium">
                      🔄 CHIP HEAT GENERATION (85°C)
                    </div>
                    <div className="text-xs text-red-400 mt-1">4.2 kW per chip array</div>
                  </div>
                  
                  {/* Cooling Flow */}
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-3">
                      <div className="text-center text-blue-300 text-sm font-medium">
                        💧 WATER COOLING LOOPS
                      </div>
                      <div className="text-xs text-blue-400 mt-1">Demineralized water at 15°C</div>
                    </div>
                    <div className="text-cyan-400">→</div>
                    <div className="bg-green-900/30 border border-green-700 rounded-lg p-3">
                      <div className="text-center text-green-300 text-sm font-medium">
                        🌡️ HEAT EXCHANGER
                      </div>
                      <div className="text-xs text-green-400 mt-1">Efficiency: 98.2%</div>
                    </div>
                    <div className="text-cyan-400">→</div>
                    <div className="bg-purple-900/30 border border-purple-700 rounded-lg p-3">
                      <div className="text-center text-purple-300 text-sm font-medium">
                        ☀️ WASTE HEAT UTILIZATION
                      </div>
                      <div className="text-xs text-purple-400 mt-1">For domestic use</div>
                    </div>
                  </div>
                  
                  {/* Cooled Output */}
                  <div className="bg-green-900/30 border border-green-700 rounded-lg p-4 w-full">
                    <div className="text-center text-green-300 font-medium">
                      🟢 CHIP TEMP ACHIEVED (57°C)
                    </div>
                    <div className="text-xs text-green-400 mt-1 flex justify-center gap-4 mt-2">
                      <span>Water Usage: 0.2 L/chip/hr</span>
                      <span>Energy Saved: 35%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Cooling Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-cyan-400 text-lg font-bold">{coolingData.efficiency}%</div>
                  <div className="text-xs text-cyan-300">Efficiency</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-blue-400 text-lg font-bold">{coolingData.waterSavings}%</div>
                  <div className="text-xs text-blue-300">Water Savings</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-green-400 text-lg font-bold">{coolingData.tempReduction}°C</div>
                  <div className="text-xs text-green-300">Temp Reduction</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-purple-400 text-lg font-bold">{systemData.waterUsage}L/hr</div>
                  <div className="text-xs text-purple-300">Water Usage</div>
                </div>
              </div>
            </div>
          </div>

          {/* Heat Recovery System */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-700/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-purple-300 flex items-center gap-2">
                <span className="text-2xl">🏭</span>
                DOMESTIC HEAT UTILIZATION
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-purple-900/20 border border-purple-700/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-purple-400">🏠</span>
                  <h3 className="text-purple-300 font-medium">Water Heating</h3>
                </div>
                <div className="text-2xl font-bold text-purple-400 mb-1">{heatRecovery.waterHeating} kW</div>
                <div className="text-sm text-purple-300">Serves {Math.round(heatRecovery.waterHeating * 2.5)} households</div>
              </div>
              
              <div className="bg-orange-900/20 border border-orange-700/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-orange-400">📈</span>
                  <h3 className="text-orange-300 font-medium">Space Heating</h3>
                </div>
                <div className="text-2xl font-bold text-orange-400 mb-1">{heatRecovery.spaceHeating} kW</div>
                <div className="text-sm text-orange-300">Serves {Math.round(heatRecovery.spaceHeating * 1.8)} households</div>
              </div>
              
              <div className="bg-green-900/20 border border-green-700/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-400">⚙️</span>
                  <h3 className="text-green-300 font-medium">Industrial Process</h3>
                </div>
                <div className="text-2xl font-bold text-green-400 mb-1">{heatRecovery.industrial} kW</div>
                <div className="text-sm text-green-300">Serves {Math.round(heatRecovery.industrial * 1.2)} facilities</div>
              </div>
            </div>
            
            <div className="mt-4 p-4 bg-slate-700/30 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-cyan-300">Total Waste Heat Utilized:</span>
                <span className="text-2xl font-bold text-cyan-400">{heatRecovery.wasteHeat} kW</span>
              </div>
              <div className="text-sm text-cyan-400">
                Benefiting {systemData.householdsBenefited} households with clean energy recovery
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* AI Recommendations */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-700/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-cyan-300 flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                AI RECOMMENDATIONS
              </h2>
            </div>
            
            <div className="space-y-3">
              {recommendations.map((rec, index) => (
                <div 
                  key={index} 
                  className="bg-slate-700/30 border border-cyan-700/20 rounded-lg p-3 text-sm"
                >
                  {rec}
                </div>
              ))}
            </div>
            
            <button className="w-full mt-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300">
              Generate New Recommendations
            </button>
          </div>

          {/* Environmental Impact */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-green-700/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-green-300">ENVIRONMENTAL IMPACT</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-green-300 text-sm">Water Conservation</span>
                  <span className="text-green-400 font-medium">+{systemData.waterUsage * 0.35}L/hr</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: '85%' }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-blue-300 text-sm">Energy Recovery</span>
                  <span className="text-blue-400 font-medium">{systemData.energyRecovered} kW</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: '78%' }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-purple-300 text-sm">Carbon Offset</span>
                  <span className="text-purple-400 font-medium">1.2 tons/day</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: '92%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-yellow-700/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-yellow-300">SYSTEM STATUS</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-yellow-300 text-sm">Cooling System</span>
                <span className="text-green-400 text-sm font-medium">ONLINE</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-300 text-sm">Heat Recovery</span>
                <span className="text-green-400 text-sm font-medium">ACTIVE</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-300 text-sm">AI Monitoring</span>
                <span className="text-green-400 text-sm font-medium">RUNNING</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-yellow-300 text-sm">Water Quality</span>
                <span className="text-green-400 text-sm font-medium">OPTIMAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterOptimizationDashboard;