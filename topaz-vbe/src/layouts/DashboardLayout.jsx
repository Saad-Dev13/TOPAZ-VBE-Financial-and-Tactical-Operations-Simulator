import React, { useEffect, useRef } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useSimulationStore } from '../store/useSimulationStore';
import { tickSimulation } from '../engine/simulationEngine';
import { 
  LayoutDashboard, 
  Rss, 
  LineChart, 
  FileText, 
  PieChart, 
  BookOpen,
  Play, 
  Pause, 
  FastForward, 
  Power 
} from 'lucide-react';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { 
    isConfigured, 
    company, 
    day, 
    targetDays, 
    isSimulating, 
    simulationSpeed,
    toggleSimulation,
    pauseSimulation,
    setSimulationSpeed,
    applyTick,
    resetSimulation,
    addNews
  } = useSimulationStore();
  
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isConfigured) {
      navigate('/');
    }
  }, [isConfigured, navigate]);

  // Simulation Loop
  useEffect(() => {
    if (day >= targetDays) return;

    if (isSimulating) {
      timerRef.current = setTimeout(() => {
        const state = useSimulationStore.getState();
        const updates = tickSimulation(state);
        applyTick(updates);
      }, simulationSpeed);
    }
    
    return () => clearTimeout(timerRef.current);
  }, [isSimulating, day, targetDays, simulationSpeed, applyTick]);

  const navLinks = [
    { to: "/app/dashboard", icon: LayoutDashboard, label: "LIVE_DASHBOARD" },
    { to: "/app/news", icon: Rss, label: "NEWS_FEED" },
    { to: "/app/analytics", icon: LineChart, label: "NARRATIVE_ANALYTICS" },
    { to: "/app/financials", icon: FileText, label: "FINANCIALS" },
    { to: "/app/ledger", icon: BookOpen, label: "GENERAL_LEDGER" },
    { to: "/app/reports", icon: PieChart, label: "REPORTS" },
  ];

  const handleEndRun = () => {
    pauseSimulation();
    addNews(`Simulation run manually terminated at Day ${day}.`, 'system');
    navigate('/app/decision');
  }

  const handleReset = () => {
    resetSimulation();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-sys-bg flex flex-col font-mono text-sys-text">
      {/* Top Status Bar */}
      <header className="h-14 border-b border-sys-border bg-sys-surface flex items-center justify-between px-4 z-10">
        <div className="flex items-center gap-4">
          <span className="font-bold text-sys-accent tracking-widest uppercase flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-sys-accent animate-pulse"></div>
            {company.name || 'TOPAZ MIMIC'}
          </span>
          <span className="text-sys-textMuted text-sm border-l border-sys-border pl-4">
            ID: {company.companyId || 'UNKNOWN'}
          </span>
        </div>
        
        {/* Simulation Controls */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-sys-bg px-3 py-1 border border-sys-border">
            <span className="text-sys-textMuted text-sm">DAY:</span>
            <span className="font-bold text-sys-accent min-w-[3ch] text-right">{day}</span>
            <span className="text-sys-textMuted text-sm">/ {targetDays}</span>
          </div>
          
          <div className="flex gap-1 bg-sys-bg border border-sys-border p-1">
            <button 
              onClick={toggleSimulation}
              className={`p-1 transition-colors ${isSimulating ? 'text-sys-bg bg-sys-accent' : 'text-sys-textMuted hover:text-sys-text hover:bg-sys-border'}`}
            >
              {isSimulating ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button 
              onClick={() => setSimulationSpeed(speed => speed === 1000 ? 200 : 1000)}
              className={`p-1 transition-colors ${simulationSpeed === 200 ? 'text-sys-bg bg-sys-accent' : 'text-sys-textMuted hover:text-sys-text hover:bg-sys-border'}`}
              title="Fast Forward"
            >
              <FastForward size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative z-0">
        {/* Sidebar */}
        <aside className="w-64 win95-window m-2 border-r-0 flex flex-col">
          <div className="win95-titlebar h-5 mb-1 px-1">
             <span className="text-[10px] font-bold">SYSTEM_MENU</span>
          </div>
          <nav className="flex-1 py-4">
            <ul className="space-y-1">
              {navLinks.map(({ to, icon: Icon, label }) => (
                <li key={to}>
                  <NavLink 
                    to={to}
                    className={({isActive}) => `flex items-center gap-2 px-4 py-1.5 transition-colors border border-transparent ${isActive ? 'win95-inset !bg-sys-accent !text-white font-bold' : 'text-sys-text hover:bg-sys-border/30'}`}
                  >
                    <Icon size={14} />
                    <span className="tracking-tight text-xs">{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          
          <div className="p-4 border-t border-sys-border space-y-3 bg-sys-bg">
            <button 
              onClick={handleEndRun}
              className="w-full py-2 px-3 text-xs tracking-wider text-sys-warn border border-sys-warn hover:bg-sys-warn hover:text-sys-bg transition-colors flex items-center justify-center gap-2 uppercase"
            >
              FORCE_END_RUN
            </button>
            <button 
              onClick={handleReset}
              className="w-full py-2 px-3 text-xs tracking-wider text-sys-red border border-sys-red hover:bg-sys-red hover:text-sys-bg transition-colors flex items-center justify-center gap-2 uppercase"
            >
              <Power size={14} /> SYS_RESET
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-2 relative">
          <div className="win95-window min-h-full h-fit flex flex-col">
            <div className="win95-titlebar h-5 mb-1 px-1">
               <span className="text-[10px] font-bold">TERMINAL_OUTPUT</span>
            </div>
            <div className="flex-1 p-6 overflow-y-auto">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}