import React from 'react';
import { useSimulationStore } from '../store/useSimulationStore';
import { PieChart, Users, Truck, Globe } from 'lucide-react';

export default function ReportsPage() {
  const { hr, rawMaterials, salesRegions, staffActions } = useSimulationStore();

  const currentCommission = hr?.remuneration?.commission || 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl text-sys-text font-bold flex items-center gap-3 border-b border-sys-border pb-4">
        <PieChart size={24} className="text-sys-warn" />
        OPERATIONAL_REPORTS
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* HR Report */}
        <div className="sys-panel p-0 flex flex-col">
          <div className="bg-sys-surface px-6 py-4 border-b border-sys-border flex items-center gap-2">
            <Users size={18} className="text-sys-blue" />
            <h2 className="text-sys-text font-bold tracking-widest text-sm">PERSONNEL ROSTER</h2>
          </div>
          <div className="p-6 overflow-x-auto flex-1 h-96">
            <table className="w-full text-left text-sm font-mono">
              <thead>
                <tr className="text-sys-textMuted tracking-wider border-b border-sys-border/50">
                  <th className="pb-2">NAME</th>
                  <th className="pb-2">ROLE</th>
                  <th className="pb-2">DEPT</th>
                  <th className="pb-2 text-right">PAY/MO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sys-border/30">
                {(hr?.employees || []).map(e => (
                  <tr key={e.id} className="hover:bg-sys-surface/30">
                    <td className="py-2">{e.name}</td>
                    <td className="py-2 text-sys-textMuted text-xs">{e.role}</td>
                    <td className="py-2 text-sys-accent">{e.department}</td>
                    <td className="py-2 text-right">${Math.round(e.monthlyPay)}</td>
                  </tr>
                ))}
                {(!hr?.employees || hr.employees.length === 0) && (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-sys-textMuted italic">[ NO_PERSONNEL_LOGGED ]</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sales Regions */}
        <div className="sys-panel p-0 flex flex-col">
          <div className="bg-sys-surface px-6 py-4 border-b border-sys-border flex items-center gap-2">
            <Globe size={18} className="text-sys-cyan" />
            <h2 className="text-sys-text font-bold tracking-widest text-sm">REGIONAL DEPLOYMENT</h2>
          </div>
          <div className="p-6 flex-1">
            <div className="space-y-4">
              {Object.entries(salesRegions || {}).map(([region, data]) => (
                <div key={region} className="border border-sys-border p-4 flex justify-between items-center bg-sys-surface/20">
                  <span className="uppercase font-bold text-sys-text">{region} AREA</span>
                  <div className="flex gap-8 text-sm">
                    <div className="text-right">
                      <div className="text-sys-textMuted text-[10px]">SALESPEOPLE</div>
                      <div className="text-sys-accent font-mono text-xl">{data.salespeople}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sys-textMuted text-[10px]">COMMISSION</div>
                      <div className="text-sys-text font-mono text-xl">{currentCommission}%</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 win95-inset bg-white/50 text-xs">
               <span className="font-bold text-sys-accent uppercase block mb-1">Current Staff Actions:</span>
               <div className="flex justify-between">
                 <span>Sales Recruit: {staffActions?.sales?.recruit}</span>
                 <span>Assembly Recruit: {staffActions?.assembly?.recruit}</span>
               </div>
            </div>
          </div>
        </div>

        {/* Supply Chain */}
        <div className="sys-panel p-0 col-span-1 lg:col-span-2">
          <div className="bg-sys-surface px-6 py-4 border-b border-sys-border flex items-center gap-2">
            <Truck size={18} className="text-sys-warn" />
            <h2 className="text-sys-text font-bold tracking-widest text-sm">SUPPLY CHAIN & LOGISTICS</h2>
          </div>
          <div className="p-6 flex items-center gap-12">
            <div className="text-center min-w-[200px]">
              <div className="text-sys-textMuted text-sm mb-1">RAW MATERIAL INVENTORY</div>
              <div className="text-6xl font-mono font-bold text-sys-warn">{rawMaterials?.inventory || 0}</div>
              <div className="text-sys-textMuted text-xs mt-1">UNITS AVAILABLE</div>
            </div>
            
            <div className="flex-1 border-l border-sys-border pl-12 space-y-4">
              <div className="win95-inset p-3 bg-white/30">
                <span className="text-[10px] font-bold text-sys-textMuted uppercase">Auto-Inventory Status</span>
                <div className={`text-sm font-bold mt-1 ${useSimulationStore.getState().autoOrderRawMaterials ? 'text-sys-accent' : 'text-sys-red'}`}>
                   {useSimulationStore.getState().autoOrderRawMaterials ? 'ENABLED (Smart Refill Active)' : 'DISABLED (Manual Ordering Only)'}
                </div>
              </div>
              <p className="text-xs text-sys-textMuted leading-relaxed">
                Logistics consumption is calculated daily based on regional demand and your "Make & Deliver" decisions. 
                Ensure your assembly workers have enough Raw Material to prevent idle production time.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}