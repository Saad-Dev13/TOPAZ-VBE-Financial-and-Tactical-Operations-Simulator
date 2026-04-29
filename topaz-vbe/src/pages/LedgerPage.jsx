import React, { useState } from 'react';
import { useSimulationStore } from '../store/useSimulationStore';
import { BookOpen, Search } from 'lucide-react';
import Tooltip from '../components/Tooltip';

export default function LedgerPage() {
  const ledger = useSimulationStore(state => state.ledger) || [];
  const [filter, setFilter] = useState('');

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);

  const filteredLedger = ledger.filter(entry => 
    entry.account.toLowerCase().includes(filter.toLowerCase()) || 
    entry.description.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto h-[85vh] flex flex-col">
      <div className="flex justify-between items-end border-b-2 border-sys-border pb-4 shrink-0">
        <Tooltip text="The General Ledger contains a chronological record of all double-entry bookkeeping transactions.">
          <h1 className="text-3xl text-sys-text font-bold flex items-center gap-3 cursor-help">
            <BookOpen size={28} className="text-sys-blue" />
            GENERAL LEDGER
          </h1>
        </Tooltip>
        
        <div className="flex gap-4 items-center">
          <button 
            onClick={() => window.print()}
            className="win95-button flex items-center gap-2 px-4 h-8 text-[10px] font-bold"
          >
            PRINT / EXPORT PDF
          </button>
          
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sys-textMuted" />
            <input 
              type="text" 
              placeholder="Search accounts..." 
              className="sys-input pl-9 w-64"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="sys-panel p-0 bg-white border border-sys-border flex-1 overflow-hidden flex flex-col shadow-inner">
        <div className="bg-sys-surface grid grid-cols-12 gap-4 px-6 py-3 border-b border-sys-border font-bold text-sm tracking-wide uppercase text-sys-text shrink-0">
          <div className="col-span-1">Day</div>
          <div className="col-span-4">Description</div>
          <div className="col-span-3">Account</div>
          <div className="col-span-2 text-right">Debit</div>
          <div className="col-span-2 text-right">Credit</div>
        </div>
        
        <div className="overflow-y-auto flex-1 p-2 space-y-1 font-mono text-sm">
          {filteredLedger.length === 0 ? (
            <div className="p-8 text-center text-sys-textMuted italic">No transactions recorded yet.</div>
          ) : (
            filteredLedger.map((entry, idx) => (
              <div 
                key={entry.id} 
                className={`grid grid-cols-12 gap-4 px-4 py-2 hover:bg-[#f4eedb] transition-colors border-b border-dashed border-sys-border/50 ${entry.credit > 0 ? 'bg-[#fdfbf7]/50' : ''}`}
              >
                <div className="col-span-1 text-sys-textMuted">{entry.day}</div>
                <div className="col-span-4 truncate" title={entry.description}>{entry.description}</div>
                <div className={`col-span-3 font-bold ${entry.credit > 0 ? 'pl-6 text-sys-red' : 'text-sys-blue'}`}>
                  {entry.account}
                </div>
                <div className="col-span-2 text-right">{entry.debit > 0 ? formatCurrency(entry.debit) : ''}</div>
                <div className="col-span-2 text-right">{entry.credit > 0 ? formatCurrency(entry.credit) : ''}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
