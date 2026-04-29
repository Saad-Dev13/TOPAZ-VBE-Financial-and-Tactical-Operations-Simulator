import React from 'react';
import { useSimulationStore } from '../store/useSimulationStore';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart, Activity } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-sys-surface border border-sys-border p-3 shadow-lg font-mono text-sm">
        <p className="text-sys-textMuted mb-2">DAY {label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="font-bold">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const { history, stats } = useSimulationStore();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl text-sys-text font-bold flex items-center gap-3 border-b border-sys-border pb-4">
        <BarChart size={24} className="text-sys-blue" />
        NARRATIVE_ANALYTICS
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="sys-panel p-6 flex flex-col justify-center items-center">
          <div className="text-sys-textMuted mb-2 text-sm">CURRENT_BRAND_SENTIMENT</div>
          <div className="text-4xl font-bold text-sys-accent flex items-center gap-2">
            {stats.brandSentiment} <span className="text-lg text-sys-textMuted">/ 100</span>
          </div>
        </div>
        <div className="sys-panel p-6 flex flex-col justify-center items-center">
          <div className="text-sys-textMuted mb-2 text-sm">CURRENT_MARKET_SHARE</div>
          <div className="text-4xl font-bold text-sys-cyan flex items-center gap-2">
            {stats.marketShare} <span className="text-lg text-sys-textMuted">%</span>
          </div>
        </div>
      </div>

      <div className="sys-panel p-0 flex flex-col">
        <div className="bg-sys-surface px-6 py-4 border-b border-sys-border flex items-center gap-2">
          <Activity size={16} className="text-sys-textMuted" />
          <h2 className="text-sys-text font-bold tracking-widest text-sm">PERFORMANCE_HISTORY</h2>
        </div>
        <div className="p-6 h-96">
          {history.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a35" vertical={false} />
                <XAxis dataKey="day" stroke="#808090" tick={{ fill: '#808090', fontSize: 12 }} tickMargin={10} />
                <YAxis yAxisId="left" stroke="#808090" tick={{ fill: '#808090', fontSize: 12 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#808090" tick={{ fill: '#808090', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Line yAxisId="left" type="monotone" dataKey="brandSentiment" name="Brand Sentiment" stroke="#4ade80" strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="marketShare" name="Market Share (%)" stroke="#06b6d4" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-sys-textMuted font-mono">
              [ AWAITING_DATA ]
            </div>
          )}
        </div>
      </div>
    </div>
  );
}