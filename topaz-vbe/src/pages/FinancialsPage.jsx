import React from 'react';
import { useSimulationStore } from '../store/useSimulationStore';
import { FileText, Download } from 'lucide-react';
import Tooltip from '../components/Tooltip';

export default function FinancialsPage() {
  const { cashInBank, assets, liabilities, products, hr, rawMaterials, cumulativeFinancials, marketing, day } = useSimulationStore();

  const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);

  // --- Balance Sheet Calculations ---
  const totalCash = cashInBank || 0;
  const rawInventoryValue = (rawMaterials?.inventory || 0) * 50;
  const finishedInventoryValue = (products || []).reduce((acc, p) => acc + ((p?.inventory || 0) * (50 + ((p?.basePriceHome || 0) * 0.1))), 0);
  
  const vehiclesValue = (assets?.vans || 0) * 20000;
  const machineryValue = (assets?.machines || 0) * 50000;
  const realEstateValue = (assets?.realEstate || 0) * 500000;
  const totalFixedAssets = vehiclesValue + machineryValue + realEstateValue;
  
  const totalAssets = totalCash + rawInventoryValue + finishedInventoryValue + totalFixedAssets;
  
  const currentLiabilities = liabilities?.loans || 0; // Simplified
  const totalEquity = totalAssets - currentLiabilities;

  // --- Income Statement (P&L) Calculations ---
  const { revenue, cogs, opex } = cumulativeFinancials;
  const grossProfit = revenue - cogs;
  
  const totalRent = ((liabilities?.rent || 0) / 30) * day;
  const totalLoanInterest = ((liabilities?.loans || 0) / 30) * day;
  const totalWages = (hr?.employees || []).reduce((acc, emp) => acc + ((emp?.monthlyPay || 0) / 30), 0) * day;
  const totalMarketing = (((marketing?.adBudget || 0) + (marketing?.narrativeCampaign || 0)) / 30) * day;
  
  const netProfit = grossProfit - opex;
  const profitMargin = revenue > 0 ? ((netProfit / revenue) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-end border-b-2 border-sys-border pb-4">
        <h1 className="text-3xl text-sys-text font-bold flex items-center gap-3">
          <FileText size={28} className="text-sys-blue" />
          FINANCIAL STATEMENTS
        </h1>
        <button className="sys-button flex items-center gap-2 py-2 px-4 text-sm font-bold bg-sys-surface text-sys-text hover:bg-sys-border">
          <Download size={18} /> EXPORT TO PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Income Statement */}
        <div className="sys-panel p-0 shadow-lg border border-sys-border bg-white">
          <div className="bg-sys-surface px-6 py-4 border-b border-sys-border">
            <h2 className="text-sys-text font-bold tracking-widest text-lg text-center uppercase">Income Statement (P&L)</h2>
            <p className="text-sys-textMuted text-xs text-center mt-1 uppercase">Cumulative for Current Run (Day {day})</p>
          </div>
          <div className="p-8 font-sans text-base space-y-6 text-sys-text">
            
            <div className="space-y-3">
              <div className="flex justify-between font-bold text-lg">
                <Tooltip text="Total income generated from the sale of goods.">
                  <span className="cursor-help border-b border-dotted border-sys-textMuted">Gross Revenue</span>
                </Tooltip>
                <span>{formatCurrency(revenue)}</span>
              </div>
              <div className="flex justify-between text-sys-textMuted">
                <Tooltip text="Direct costs attributable to the production of the goods sold (Raw Materials + Direct Labor).">
                  <span className="cursor-help border-b border-dotted border-sys-textMuted">Cost of Goods Sold (COGS)</span>
                </Tooltip>
                <span>- {formatCurrency(cogs)}</span>
              </div>
              <div className="flex justify-between font-bold pt-3 border-t border-sys-border">
                <Tooltip text="Revenue minus COGS. The profit made after deducting the direct costs.">
                  <span className="cursor-help border-b border-dotted border-sys-textMuted">Gross Profit</span>
                </Tooltip>
                <span className="text-sys-blue">{formatCurrency(grossProfit)}</span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-dashed border-sys-border">
              <h3 className="font-bold text-sys-textMuted mb-2 uppercase text-sm">Operating Expenses (OPEX)</h3>
              
              <div className="flex justify-between text-sys-textMuted pl-4">
                <span>Payroll Expense</span>
                <span>{formatCurrency(totalWages)}</span>
              </div>
              <div className="flex justify-between text-sys-textMuted pl-4">
                <span>Marketing & PR Expense</span>
                <span>{formatCurrency(totalMarketing)}</span>
              </div>
              <div className="flex justify-between text-sys-textMuted pl-4">
                <span>Rent & Facilities</span>
                <span>{formatCurrency(totalRent)}</span>
              </div>
              <div className="flex justify-between text-sys-textMuted pl-4">
                <span>Interest & Maintenance</span>
                <span>{formatCurrency(totalLoanInterest)}</span>
              </div>
              
              <div className="flex justify-between text-sys-text font-bold pt-2 border-t border-sys-border/50">
                <Tooltip text="Total indirect costs of running the business.">
                  <span className="cursor-help border-b border-dotted border-sys-textMuted">Total OPEX</span>
                </Tooltip>
                <span>- {formatCurrency(opex)}</span>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t-2 border-sys-border">
              <div className="flex justify-between font-bold text-xl">
                <Tooltip text="The bottom line: Gross Profit minus Operating Expenses.">
                  <span className="cursor-help border-b border-dotted border-sys-textMuted">Net Profit (Loss)</span>
                </Tooltip>
                <span className={netProfit >= 0 ? "text-sys-blue" : "text-sys-red"}>
                  {formatCurrency(netProfit)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-sys-textMuted">
                <Tooltip text="Net profit as a percentage of total revenue. Measures profitability.">
                  <span className="cursor-help border-b border-dotted border-sys-textMuted">Net Profit Margin</span>
                </Tooltip>
                <span>{profitMargin}%</span>
              </div>
            </div>

          </div>
        </div>

        {/* Balance Sheet */}
        <div className="sys-panel p-0 shadow-lg border border-sys-border bg-white">
          <div className="bg-sys-surface px-6 py-4 border-b border-sys-border">
            <h2 className="text-sys-text font-bold tracking-widest text-lg text-center uppercase">Balance Sheet</h2>
            <p className="text-sys-textMuted text-xs text-center mt-1 uppercase">Snapshot As of Day {day}</p>
          </div>
          <div className="p-8 font-sans text-base space-y-8 text-sys-text">
            
            <div>
              <h3 className="text-sys-blue font-bold mb-4 border-b border-sys-border pb-2 uppercase text-lg">Assets</h3>
              <div className="space-y-3 pl-2">
                <div className="flex justify-between">
                  <Tooltip text="Liquid cash currently available in the corporate bank account.">
                    <span className="cursor-help border-b border-dotted border-sys-textMuted text-sys-textMuted">Cash & Equivalents</span>
                  </Tooltip>
                  <span className="font-mono">{formatCurrency(totalCash)}</span>
                </div>
                
                <div className="flex justify-between pl-4">
                  <span className="text-sys-textMuted text-sm">Raw Materials Inventory</span>
                  <span className="font-mono text-sm">{formatCurrency(rawInventoryValue)}</span>
                </div>
                <div className="flex justify-between pl-4">
                  <span className="text-sys-textMuted text-sm">Finished Goods Inventory</span>
                  <span className="font-mono text-sm">{formatCurrency(finishedInventoryValue)}</span>
                </div>
                
                <div className="flex justify-between">
                  <Tooltip text="Long-term physical assets used in operations.">
                    <span className="cursor-help border-b border-dotted border-sys-textMuted text-sys-textMuted">Fixed Assets (Facilities, Machinery, Vans)</span>
                  </Tooltip>
                  <span className="font-mono">{formatCurrency(totalFixedAssets)}</span>
                </div>
                <div className="flex justify-between font-bold pt-3 border-t border-sys-border">
                  <span>TOTAL ASSETS</span>
                  <span className="font-mono text-sys-blue">{formatCurrency(totalAssets)}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sys-red font-bold mb-4 border-b border-sys-border pb-2 uppercase text-lg">Liabilities & Equity</h3>
              <div className="space-y-3 pl-2">
                <div className="flex justify-between">
                  <Tooltip text="Outstanding debt that the company owes to external parties.">
                    <span className="cursor-help border-b border-dotted border-sys-textMuted text-sys-textMuted">Current Liabilities (Loans/Debt)</span>
                  </Tooltip>
                  <span className="font-mono">{formatCurrency(currentLiabilities)}</span>
                </div>
                <div className="flex justify-between">
                  <Tooltip text="The owner's residual claim after debts have been paid (Assets - Liabilities).">
                    <span className="cursor-help border-b border-dotted border-sys-textMuted text-sys-textMuted">Shareholder Equity</span>
                  </Tooltip>
                  <span className="font-mono">{formatCurrency(totalEquity)}</span>
                </div>
                <div className="flex justify-between font-bold pt-3 border-t border-sys-border">
                  <span>TOTAL LIABILITIES & EQUITY</span>
                  <span className="font-mono text-sys-red">{formatCurrency(currentLiabilities + totalEquity)}</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}