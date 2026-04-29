import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSimulationStore } from '../store/useSimulationStore';
import RetroDecisionForm from '../components/RetroDecisionForm';

export default function SetupPage() {
  const navigate = useNavigate();
  const store = useSimulationStore();
  const { updateState, autoFillMockData } = store;

  const handleStart = () => {
    updateState({ isConfigured: true });
    navigate('/app/dashboard');
  };

  const handleQuickStart = () => {
    autoFillMockData();
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-sys-bg flex flex-col items-center pt-8 pb-12 font-sans select-none">
      <h1 className="text-2xl text-sys-red font-bold mb-6 w-full max-w-[950px] text-left">
        Decision Form (click any active area as a link)
      </h1>
      
      <RetroDecisionForm 
        store={store} 
        onAction={handleStart} 
        actionLabel="OK" 
      />
      
      <div className="mt-4 w-full max-w-[950px] flex justify-between">
        <button onClick={handleQuickStart} className="win95-button px-6 font-bold text-xs h-6">AUTO-FILL QUICK START</button>
        <button 
          onClick={() => { localStorage.clear(); window.location.reload(); }} 
          className="win95-button px-4 text-sys-red font-bold text-[10px] h-6"
        >
          RESET ALL DATA (FIX CRASH)
        </button>
      </div>
    </div>
  );
}