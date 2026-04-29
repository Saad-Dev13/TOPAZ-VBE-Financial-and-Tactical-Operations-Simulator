import React from 'react';
import { useSimulationStore } from '../store/useSimulationStore';
import { Terminal } from 'lucide-react';

export default function NewsPage() {
  const { newsFeed } = useSimulationStore();

  return (
    <div className="space-y-6 h-full flex flex-col">
      <h1 className="text-2xl text-sys-text font-bold flex items-center gap-3 border-b border-sys-border pb-4">
        <Terminal size={24} className="text-sys-accent" />
        NEWS_FEED
      </h1>
      
      <div className="sys-panel flex-1 flex flex-col">
        <div className="bg-sys-surface px-6 py-3 border-b border-sys-border flex justify-between items-center text-xs text-sys-textMuted">
          <span>EVENT_LOG</span>
          <span>{newsFeed.length} ENTRIES</span>
        </div>
        <div className="p-6 flex-1 overflow-y-auto font-mono text-sm space-y-2">
          {newsFeed.length === 0 ? (
            <div className="h-full flex items-center justify-center text-sys-textMuted">
              [ NO_DATA_AVAILABLE ]
            </div>
          ) : (
            newsFeed.map((news, idx) => (
              <div key={idx} className="flex gap-4 border-b border-sys-border/30 pb-2 mb-2 last:border-0 hover:bg-sys-surface/20 p-2 transition-colors">
                <div className="text-sys-textMuted w-16 flex-shrink-0">
                  DAY {news.day.toString().padStart(3, '0')}
                </div>
                <div className="w-24 flex-shrink-0">
                  {news.type === 'system' && <span className="text-sys-cyan">[SYSTEM]</span>}
                  {news.type === 'alert' && <span className="text-sys-red">[ALERT]</span>}
                  {news.type === 'info' && <span className="text-sys-accent">[INFO]</span>}
                </div>
                <div className={`${news.type === 'alert' ? 'text-sys-red' : news.type === 'system' ? 'text-sys-text' : 'text-sys-textMuted'}`}>
                  {news.message}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}