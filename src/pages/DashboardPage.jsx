import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSimulationStore } from '../store/useSimulationStore';
import { DollarSign, Users, Package, TrendingUp } from 'lucide-react';
import Tooltip from '../components/Tooltip';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { cashInBank, hr, products, stats, newsFeed, day, targetDays } = useSimulationStore();
  
  useEffect(() => {
    if (day >= targetDays) {
      navigate('/app/decision');
    }
  }, [day, targetDays, navigate]);
  
  const totalEmployees = hr?.employees?.length || 0;
  const totalInventory = (products || []).reduce((acc, p) => acc + (p?.inventory || 0), 0);
  
  // Format currency
  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl text-sys-text font-bold flex items-center gap-3 border-b border-sys-border pb-4">
        <div className="w-3 h-3 bg-sys-accent animate-pulse rounded-full"></div>
        LIVE_DASHBOARD
      </h1>
      
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="sys-panel p-6">
          <Tooltip text="Total liquid cash available for operations.">
            <div className="flex justify-between items-start mb-4 cursor-help">
              <span className="text-sys-textMuted text-sm tracking-wider uppercase border-b border-dotted border-sys-textMuted">Cash Reserves</span>
              <DollarSign size={20} className="text-sys-accent" />
            </div>
          </Tooltip>
          <div className={`text-3xl font-bold ${cashInBank < 0 ? 'text-sys-red' : 'text-sys-text'}`}>
            {formatCurrency(cashInBank)}
          </div>
        </div>
        
        <div className="sys-panel p-6">
          <Tooltip text="Total number of hired employees across all departments.">
            <div className="flex justify-between items-start mb-4 cursor-help">
              <span className="text-sys-textMuted text-sm tracking-wider uppercase border-b border-dotted border-sys-textMuted">Active Personnel</span>
              <Users size={20} className="text-sys-blue" />
            </div>
          </Tooltip>
          <div className="text-3xl font-bold text-sys-text">
            {totalEmployees}
          </div>
        </div>

        <div className="sys-panel p-6">
          <Tooltip text="Total units of finished goods ready for sale.">
            <div className="flex justify-between items-start mb-4 cursor-help">
              <span className="text-sys-textMuted text-sm tracking-wider uppercase border-b border-dotted border-sys-textMuted">Total Inventory</span>
              <Package size={20} className="text-sys-warn" />
            </div>
          </Tooltip>
          <div className="text-3xl font-bold text-sys-text">
            {totalInventory} <span className="text-sm text-sys-textMuted font-normal">units</span>
          </div>
        </div>

        <div className="sys-panel p-6">
          <Tooltip text="Percentage of the total available market you currently dominate.">
            <div className="flex justify-between items-start mb-4 cursor-help">
              <span className="text-sys-textMuted text-sm tracking-wider uppercase border-b border-dotted border-sys-textMuted">Market Share</span>
              <TrendingUp size={20} className="text-sys-cyan" />
            </div>
          </Tooltip>
          <div className="text-3xl font-bold text-sys-text">
            {stats?.marketShare || 0}%
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Products List */}
        <div className="col-span-2 sys-panel p-0 flex flex-col">
          <div className="bg-sys-surface px-6 py-4 border-b border-sys-border">
            <h2 className="text-sys-text font-bold tracking-widest text-sm">PRODUCT_STATUS</h2>
          </div>
          <div className="p-6 flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-sys-textMuted text-xs tracking-wider border-b border-sys-border">
                  <th className="pb-3 font-normal">PRODUCT_ID</th>
                  <th className="pb-3 font-normal">NAME</th>
                  <th className="pb-3 font-normal">PRICE (HOME)</th>
                  <th className="pb-3 font-normal">INVENTORY</th>
                  <th className="pb-3 font-normal">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sys-border/50">
                {(products || []).map(p => (
                  <tr key={p.id} className="hover:bg-sys-surface/30 transition-colors">
                    <td className="py-4 text-sys-textMuted">{p.id}</td>
                    <td className="py-4 font-bold text-sys-accent">{p.name}</td>
                    <td className="py-4">{formatCurrency(p.basePriceHome)}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-sys-surface rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${p.inventory > 100 ? 'bg-sys-accent' : p.inventory > 20 ? 'bg-sys-warn' : 'bg-sys-red'}`} 
                            style={{ width: `${Math.min(100, (p.inventory / 200) * 100)}%` }}
                          ></div>
                        </div>
                        <span className={p.inventory === 0 ? 'text-sys-red' : ''}>{p.inventory}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {p.inventory === 0 ? (
                        <span className="text-xs bg-sys-red/10 text-sys-red px-2 py-1 border border-sys-red/30">OUT_OF_STOCK</span>
                      ) : p.inventory < 20 ? (
                        <span className="text-xs bg-sys-warn/10 text-sys-warn px-2 py-1 border border-sys-warn/30">LOW_STOCK</span>
                      ) : (
                        <span className="text-xs bg-sys-accent/10 text-sys-accent px-2 py-1 border border-sys-accent/30">NOMINAL</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Ticker / Recent Events */}
        <div className="col-span-1 sys-panel p-0 flex flex-col h-96">
          <div className="bg-sys-surface px-6 py-4 border-b border-sys-border">
            <h2 className="text-sys-text font-bold tracking-widest text-sm">LIVE_TICKER</h2>
          </div>
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {(newsFeed || []).slice(0, 8).map((news, idx) => (
              <div key={idx} className="flex gap-3 text-sm">
                <span className="text-sys-textMuted min-w-[5ch]">D{news.day}</span>
                <span className={`flex-1 ${news.type === 'system' ? 'text-sys-accent font-bold' : news.type === 'alert' ? 'text-sys-red' : 'text-sys-text'}`}>
                  {news.message}
                </span>
              </div>
            ))}
            {newsFeed.length === 0 && (
              <p className="text-sys-textMuted text-center mt-10">No recent events logged.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}