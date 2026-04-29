import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSimulationStore } from '../store/useSimulationStore';
import RetroDecisionForm from '../components/RetroDecisionForm';
import { Zap, Shield, Target, TrendingDown, Layers, Lightbulb, AlertTriangle, CheckCircle } from 'lucide-react';

export default function DecisionPage() {
  const navigate = useNavigate();
  const store = useSimulationStore();
  const { day, cashInBank, stats, cumulativeFinancials, updateState, simulationData, products, rawMaterials, salesRegions } = store;

  const handleNextQuarter = () => {
    const nextQuarter = parseInt(simulationData.quarter) + 1;
    updateState({ 
      day: 0, 
      isSimulating: false, 
      simulationData: { ...simulationData, quarter: nextQuarter.toString() },
      cumulativeFinancials: { revenue: 0, cogs: 0, opex: 0 }
    });
    navigate('/app/dashboard');
  };

  const applyStrategy = (type) => {
    const s = { ...store };
    const p = [...products];
    const m = { ...s.marketing };
    const hr = { ...s.hr };
    const r = { ...s.research };
    const st = { ...s.staffActions };
    const l = { ...s.logistics };
    const sr = { ...s.salesRegions };

    if (type === 'AGGRESSIVE') {
      p.forEach(pr => { pr.basePriceHome += 50; pr.basePriceExport += 50; });
      m.adBudget = 25000;
      m.tradePress = [5000, 5000, 5000];
      st.sales.recruit = 8;
      st.assembly.recruit = 12;
      r.expenditure = [2000, 2000, 2000];
      Object.keys(l).forEach(reg => l[reg] = [50, 50, 50]);
      Object.keys(sr).forEach(reg => sr[reg] = { salespeople: 5 });
    } else if (type === 'DEFENSIVE') {
      p.forEach(pr => { pr.basePriceHome -= 20; pr.basePriceExport -= 20; });
      m.adBudget = 5000;
      m.tradePress = [1000, 1000, 1000];
      st.sales.recruit = 0;
      st.assembly.recruit = 0;
      r.expenditure = [200, 200, 200];
      Object.keys(l).forEach(reg => l[reg] = [10, 10, 10]);
      Object.keys(sr).forEach(reg => sr[reg] = { salespeople: 2 });
    } else if (type === 'PREMIUM') {
      p.forEach(pr => { pr.basePriceHome += 200; pr.basePriceExport += 250; pr.improvements = true; });
      m.adBudget = 40000;
      m.narrativeCampaign = 15000;
      r.expenditure = [10000, 10000, 10000];
      Object.keys(l).forEach(reg => l[reg] = [5, 5, 5]); 
      Object.keys(sr).forEach(reg => sr[reg] = { salespeople: 10 });
    } else if (type === 'VOLUME') {
      p.forEach(pr => { pr.basePriceHome -= 100; pr.basePriceExport -= 100; });
      st.assembly.recruit = 20;
      hr.shiftLevel = 2;
      Object.keys(l).forEach(reg => l[reg] = [200, 200, 200]);
      Object.keys(sr).forEach(reg => sr[reg] = { salespeople: 8 });
    } else if (type === 'LEAN') {
      st.sales.recruit = 0;
      st.assembly.recruit = 0;
      m.adBudget = 0;
      m.tradePress = [0, 0, 0];
      hr.assemblyWage += 2; 
      r.expenditure = [5000, 5000, 5000];
      Object.keys(sr).forEach(reg => sr[reg] = { salespeople: 1 });
    }

    updateState({ products: p, marketing: m, hr, research: r, staffActions: st, logistics: l, salesRegions: sr });
  };

  const getSmartSuggestions = () => {
    const suggestions = [];
    if (cashInBank < 200000) suggestions.push({ type: 'warning', text: 'Liquidity is low. Consider reducing Marketing/R&D and increasing product prices slightly.' });
    if (stats.marketShare < 10) suggestions.push({ type: 'tip', text: 'Market Share is below target. Increase Salesperson allocation and Regional Logistics (Make & Deliver).' });
    if (stats.brandSentiment < 40) suggestions.push({ type: 'warning', text: 'Consumer Sentiment is critical. Invest heavily in Research Expenditure and Tick Product Improvements.' });
    if (rawMaterials.inventory < 1000) suggestions.push({ type: 'tip', text: 'Raw Material stock is low. Enable "Auto-fill Inventory" to prevent production bottlenecks.' });
    
    if (suggestions.length === 0) suggestions.push({ type: 'success', text: 'Your operations are balanced. Focus on incremental growth and operational efficiency.' });
    return suggestions;
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);

  return (
    <div className="min-h-screen bg-sys-bg flex flex-col items-center pt-4 pb-12 font-sans select-none overflow-y-auto">
      
      {/* PERFORMANCE REPORT & SMART ANALYSIS */}
      <div className="w-full max-w-[950px] grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 win95-window border-t-[#ffffff] border-l-[#ffffff] border-b-[#000000] border-r-[#000000]">
          <div className="win95-titlebar h-5 flex items-center px-1 bg-gradient-to-r from-sys-accent to-sys-accentLight">
             <span className="text-[10px] text-white font-bold uppercase">Quarterly Performance Analysis</span>
          </div>
          <div className="p-4 bg-sys-surface h-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="win95-inset bg-white p-3 flex flex-col items-center">
                <span className="text-[9px] font-bold text-sys-textMuted uppercase mb-1">Final Cash Position</span>
                <span className="text-lg font-bold text-sys-accent">{formatCurrency(cashInBank)}</span>
              </div>
              <div className="win95-inset bg-white p-3 flex flex-col items-center">
                <span className="text-[9px] font-bold text-sys-textMuted uppercase mb-1">Market Dominance</span>
                <span className="text-lg font-bold text-sys-blue">{stats.marketShare}%</span>
              </div>
              <div className="win95-inset bg-white p-3 flex flex-col items-center">
                <span className="text-[9px] font-bold text-sys-textMuted uppercase mb-1">Total Revenue</span>
                <span className="text-lg font-bold text-sys-accent">{formatCurrency(cumulativeFinancials.revenue)}</span>
              </div>
              <div className="win95-inset bg-white p-3 flex flex-col items-center">
                <span className="text-[9px] font-bold text-sys-textMuted uppercase mb-1">Brand Health</span>
                <span className="text-lg font-bold text-sys-accent">{Math.round(stats.brandSentiment)}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="win95-window border-t-[#ffffff] border-l-[#ffffff] border-b-[#000000] border-r-[#000000]">
          <div className="win95-titlebar h-5 flex items-center px-1 bg-[#008000]">
             <span className="text-[10px] text-white font-bold uppercase flex items-center gap-1"><Lightbulb size={12}/> Smart Consultant</span>
          </div>
          <div className="p-3 bg-sys-surface h-full overflow-y-auto space-y-3">
             {getSmartSuggestions().map((s, idx) => (
               <div key={idx} className="flex gap-2 text-[10px] leading-tight">
                 {s.type === 'warning' ? <AlertTriangle size={14} className="text-sys-red shrink-0" /> : <CheckCircle size={14} className="text-sys-accent shrink-0" />}
                 <span className="font-bold">{s.text}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* STRATEGY AUTO-FILL OPTIONS */}
      <div className="w-full max-w-[950px] mb-6">
        <div className="text-[11px] font-bold text-sys-textMuted uppercase mb-2 ml-1">Smart Strategy Presets (Auto-fill Decision Sheet)</div>
        <div className="grid grid-cols-5 gap-2">
          {[
            { id: 'AGGRESSIVE', icon: Zap, label: 'AGGRESSIVE', desc: 'High prices, max marketing spend, and rapid staff expansion for growth.' },
            { id: 'DEFENSIVE', icon: Shield, label: 'DEFENSIVE', desc: 'Lower prices and minimal overhead to protect share during lean times.' },
            { id: 'PREMIUM', icon: Target, label: 'PREMIUM', desc: 'High-quality focus with luxury pricing and heavy R&D investment.' },
            { id: 'VOLUME', icon: TrendingDown, label: 'VOLUME', desc: 'Low-cost, mass-market approach with high production targets.' },
            { id: 'LEAN', icon: Layers, label: 'LEAN', desc: 'Minimalist operations focusing on automation and efficiency.' },
          ].map(st => (
            <button 
              key={st.id}
              onClick={()=>applyStrategy(st.id)} 
              className="win95-button flex flex-col items-center gap-1 p-2 hover:bg-sys-accent hover:text-white group h-28"
            >
              <st.icon size={20} className="group-hover:text-white text-sys-accent" />
              <span className="text-[10px] font-bold uppercase">{st.label}</span>
              <p className="text-[8px] text-center mt-1 leading-tight group-hover:text-white/80">{st.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="w-full max-w-[950px] border-t border-sys-border pt-4">
        <h1 className="text-xl text-sys-red font-bold mb-4 ml-1 uppercase">
          Quarter {parseInt(simulationData.quarter) + 1} Decision Sheet
        </h1>
        <RetroDecisionForm 
          store={store} 
          onAction={handleNextQuarter} 
          actionLabel="SUBMIT FOR NEXT QUARTER" 
        />
      </div>
      
    </div>
  );
}