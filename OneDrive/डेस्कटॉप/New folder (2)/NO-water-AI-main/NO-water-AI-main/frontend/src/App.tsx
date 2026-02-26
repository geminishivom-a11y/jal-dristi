import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Thermal from "./Thermal";
import Recovery from "./Recovery";
import DashboardStats from './components/DashboardStats';
import TaskTransfer from './components/TaskTransfer';
import GeminiAnalysis from './components/GeminiAnalysis';
import WaterOptimizationDashboard from './components/WaterOptimizationDashboard';
import './styles.css';

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  return (
    <nav className="nav">
      <div className="nav-left">Jal-Drishti</div>
      
      {/* Hamburger menu for mobile */}
      <div className="nav-toggle" onClick={toggleMenu}>
        <span className="hamburger"></span>
        <span className="hamburger"></span>
        <span className="hamburger"></span>
      </div>
      
      {/* Desktop Navigation */}
      <div className="nav-right desktop-nav">
        <Link to="/water-optimization">Water Optimization</Link>
        <Link to="/dashboard">Performance Dashboard</Link>
        <Link to="/thermal">Chip Thermal</Link>
        <Link to="/recovery">Heat Recovery</Link>
        <Link to="/task-transfer">Task Transfer</Link>
        <Link to="/ai-analysis">AI Analysis</Link>
      </div>
      
      {/* Mobile Navigation */}
      <div className={`nav-right mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        <Link to="/water-optimization" onClick={() => setIsMenuOpen(false)}>Water Optimization</Link>
        <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Performance Dashboard</Link>
        <Link to="/thermal" onClick={() => setIsMenuOpen(false)}>Chip Thermal</Link>
        <Link to="/recovery" onClick={() => setIsMenuOpen(false)}>Heat Recovery</Link>
        <Link to="/task-transfer" onClick={() => setIsMenuOpen(false)}>Task Transfer</Link>
        <Link to="/ai-analysis" onClick={() => setIsMenuOpen(false)}>AI Analysis</Link>
      </div>
    </nav>
  );
}

export default function App() {
  const navigate = useNavigate();
  return (
    <div className="app-root">
      <Routes>
        <Route path="/" element={<Signup onComplete={() => navigate('/water-optimization')} />} />
        <Route path="/dashboard" element={<>
          <Nav />
          <Dashboard />
        </>} />
        <Route path="/thermal" element={<>
          <Nav />
          <Thermal />
        </>} />
        <Route path="/recovery" element={<>
          <Nav />
          <Recovery />
        </>} />
        {/* New routes for enhanced features */}
        <Route path="/water-optimization" element={<>
          <Nav />
          <WaterOptimizationDashboard />
        </>} />
        <Route path="/dashboard-stats" element={<>
          <Nav />
          <DashboardStats />
        </>} />
        <Route path="/task-transfer" element={<>
          <Nav />
          <TaskTransfer />
        </>} />
        <Route path="/ai-analysis" element={<>
          <Nav />
          <GeminiAnalysis />
        </>} />
      </Routes>
    </div>
  );
}