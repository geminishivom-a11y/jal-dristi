import React, { useState } from 'react';
import { analyzeWithGemini } from '../api';

// Simple SVG Icon Components
const ThermometerIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
  </svg>
);

const CpuIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M15 2v2" />
    <path d="M15 20v2" />
    <path d="M2 15h2" />
    <path d="M2 9h2" />
    <path d="M20 15h2" />
    <path d="M20 9h2" />
    <path d="M9 2v2" />
    <path d="M9 20v2" />
  </svg>
);

const BrainIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4.002 4.002 0 0 0 12 18.125a4 4 0 0 0 7.97 0 4 4 0 0 0 .555-6.588 4 4 0 0 0-2.525-5.77A3 3 0 1 0 12 5" />
    <path d="M12 13.5V5" />
  </svg>
);

const ActivityIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const ServerIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6" y2="6" />
    <line x1="6" y1="18" x2="6" y2="18" />
  </svg>
);

const ZapIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const AlertTriangleIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);

const CheckCircleIcon = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="m9 11 3 3L22 4" />
  </svg>
);

const GeminiAnalysis: React.FC = () => {
  const [chipTemp, setChipTemp] = useState<number>(65);
  const [serverLoad, setServerLoad] = useState<number>(75);
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleAnalysis = async () => {
    setLoading(true);
    try {
      const result = await analyzeWithGemini(chipTemp, serverLoad);
      setAnalysis(result.analysis || 'No analysis available');
    } catch (error) {
      console.error('Error getting Gemini analysis:', error);
      setAnalysis('Error occurred while fetching analysis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-cyan-100 p-6 font-mono">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-cyan-400 mb-2">GEMINI AI ANALYSIS</h1>
        <div className="h-1 w-32 bg-cyan-500 rounded-full mb-4"></div>
        <p className="text-cyan-300 text-sm">ENTERPRISE-GRADE THERMAL OPTIMIZATION & WORKLOAD MANAGEMENT</p>
      </div>

      {/* Main Input Form */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6 mb-8 shadow-2xl shadow-cyan-500/10">
        <h2 className="text-xl font-bold text-cyan-300 mb-6 flex items-center gap-2">
          <span className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></span>
          SYSTEM METRICS INPUT
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-cyan-300 text-sm font-medium mb-2">
              CHIP TEMPERATURE (°C)
            </label>
            <div className="relative">
              <input
                type="number"
                value={chipTemp}
                onChange={(e) => setChipTemp(Number(e.target.value))}
                className="w-full bg-slate-800/50 border border-cyan-700/50 rounded-lg py-3 px-4 text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                min="0"
                max="100"
              />
              <div className="absolute right-3 top-3 text-cyan-400">
                <ThermometerIcon />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-cyan-300 text-sm font-medium mb-2">
              SERVER LOAD (%)
            </label>
            <div className="relative">
              <input
                type="number"
                value={serverLoad}
                onChange={(e) => setServerLoad(Number(e.target.value))}
                className="w-full bg-slate-800/50 border border-cyan-700/50 rounded-lg py-3 px-4 text-cyan-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                min="0"
                max="100"
              />
              <div className="absolute right-3 top-3 text-cyan-400">
                <CpuIcon />
              </div>
            </div>
          </div>
        </div>
        
        <button
          onClick={handleAnalysis}
          disabled={loading}
          className="mt-6 w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ANALYZING THERMAL DATA...
            </>
          ) : (
            <>
              <BrainIcon />
              INITIATE GEMINI ANALYSIS
            </>
          )}
        </button>
      </div>

      {/* Architecture Topology & Pipeline */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6 mb-8 shadow-2xl shadow-cyan-500/10">
        <h2 className="text-xl font-bold text-cyan-300 mb-6 flex items-center gap-2">
          <ActivityIcon />
          DATA FLOW ARCHITECTURE
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-6">
          {/* Node 1 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-slate-800 border-2 border-cyan-600 rounded-xl flex items-center justify-center mb-3 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
              <ServerIcon className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-cyan-300 font-bold text-sm mb-1">TELEMETRY INGESTION</h3>
            <p className="text-cyan-500 text-xs max-w-32">Real-time Node Monitoring</p>
            <p className="text-cyan-700 text-xs mt-1">Capturing T-junction temperatures & CPU/GPU Utilization metrics</p>
          </div>
          
          {/* Connection 1 */}
          <div className="hidden md:block flex-1 h-1 bg-gradient-to-r from-cyan-600 to-cyan-400 relative">
            <div className="absolute inset-0 bg-cyan-400 animate-pulse opacity-30"></div>
          </div>
          
          {/* Node 2 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-slate-800 border-2 border-cyan-600 rounded-xl flex items-center justify-center mb-3 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300 animate-pulse">
              <BrainIcon className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-cyan-300 font-bold text-sm mb-1">NEURAL INFERENCE</h3>
            <p className="text-cyan-500 text-xs max-w-32">Gemini LLM Processing Engine</p>
            <p className="text-cyan-700 text-xs mt-1">Active AI analysis with real-time processing</p>
          </div>
          
          {/* Connection 2 */}
          <div className="hidden md:block flex-1 h-1 bg-gradient-to-r from-cyan-600 to-cyan-400 relative">
            <div className="absolute inset-0 bg-cyan-400 animate-pulse opacity-30"></div>
          </div>
          
          {/* Node 3 */}
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-slate-800 border-2 border-cyan-600 rounded-xl flex items-center justify-center mb-3 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
              <ZapIcon className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-cyan-300 font-bold text-sm mb-1">ACTUATION & ROUTING</h3>
            <p className="text-cyan-500 text-xs max-w-32">Automated Workload Migration</p>
            <p className="text-cyan-700 text-xs mt-1">Dynamic workload balancing and optimization</p>
          </div>
        </div>
      </div>

      {/* Hardware Diagnostics & Risk Panel */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6 mb-8 shadow-2xl shadow-cyan-500/10">
        <h2 className="text-xl font-bold text-cyan-300 mb-6 flex items-center gap-2">
          <AlertTriangleIcon />
          THERMAL THROTTLING & HARDWARE DIAGNOSTICS
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-800/30 border border-cyan-700/30 rounded-lg p-4">
            <h3 className="text-cyan-400 font-bold text-sm mb-2">SILICON DEGRADATION PREVENTION</h3>
            <p className="text-cyan-600 text-xs">Advanced thermal management algorithms prevent permanent silicon damage through predictive cooling strategies and real-time temperature monitoring.</p>
          </div>
          
          <div className="bg-slate-800/30 border border-cyan-700/30 rounded-lg p-4">
            <h3 className="text-cyan-400 font-bold text-sm mb-2">THERMAL RUNAWAY MITIGATION</h3>
            <p className="text-cyan-600 text-xs">Proactive thermal runaway detection with automatic workload redistribution and emergency cooling protocols to maintain safe operating temperatures.</p>
          </div>
          
          <div className="bg-slate-800/30 border border-cyan-700/30 rounded-lg p-4">
            <h3 className="text-cyan-400 font-bold text-sm mb-2">DYNAMIC WORKLOAD BALANCING</h3>
            <p className="text-cyan-600 text-xs">Intelligent load distribution across available resources with real-time performance optimization and automatic failover capabilities.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-slate-800/50 border border-red-500/30 rounded-lg p-3">
            <div className="text-red-400 font-mono text-xs mb-1">[T-MAX LIMIT]</div>
            <div className="text-red-300 font-mono text-lg font-bold">105°C</div>
          </div>
          
          <div className="bg-slate-800/50 border border-yellow-500/30 rounded-lg p-3">
            <div className="text-yellow-400 font-mono text-xs mb-1">[CRITICAL LOAD]</div>
            <div className="text-yellow-300 font-mono text-lg font-bold">&gt;85%</div>
          </div>
          
          <div className="bg-slate-800/50 border border-green-500/30 rounded-lg p-3">
            <div className="text-green-400 font-mono text-xs mb-1">[COOLING STATUS]</div>
            <div className="text-green-300 font-mono text-lg font-bold">ACTIVE</div>
          </div>
          
          <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-3">
            <div className="text-cyan-400 font-mono text-xs mb-1">[AI STATUS]</div>
            <div className="text-cyan-300 font-mono text-lg font-bold">ONLINE</div>
          </div>
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-800/30 rounded-xl p-6 shadow-2xl shadow-cyan-500/10 animate-fade-in">
          <h2 className="text-xl font-bold text-cyan-300 mb-4 flex items-center gap-2">
            <CheckCircleIcon />
            AI ANALYSIS RESULTS
          </h2>
          <div className="bg-slate-800/30 border border-cyan-700/30 rounded-lg p-4 font-mono text-sm text-cyan-200 whitespace-pre-wrap">
            {analysis}
          </div>
        </div>
      )}

      {/* System Status Footer */}
      <div className="mt-8 pt-4 border-t border-cyan-800/30 flex items-center justify-between text-xs text-cyan-600">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>SYSTEM STATUS: TELEMETRY ACTIVE</span>
        </div>
        <div className="text-cyan-700">
          LAST UPDATE: {new Date().toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

export default GeminiAnalysis;