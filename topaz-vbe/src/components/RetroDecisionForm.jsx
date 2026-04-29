import React from 'react';

export default function RetroDecisionForm({ store, onAction, actionLabel }) {
  const {
    simulationData = { code: '', year: '', quarter: '' },
    company = { name: '', companyNumber: '', companyId: '' },
    products = [],
    marketing = { tradePress: [0, 0, 0], adBudget: 0, narrativeCampaign: 0 },
    salesRegions = { export: {}, south: {}, west: {}, north: {} },
    logistics = { export: [0, 0, 0], south: [0, 0, 0], west: [0, 0, 0], north: [0, 0, 0] },
    hr = { assemblyWage: 0, shiftLevel: 1, remuneration: { salary: 0, commission: 0 } },
    staffActions = { sales: { recruit: 0, dismiss: 0, train: 0 }, assembly: { recruit: 0, dismiss: 0, train: 0 } },
    assets = { vans: 0, machines: 0 },
    assetActions = { vansToBuy: 0, vansToSell: 0, machinesToOrder: 0, machinesToSell: 0 },
    financials = { dividendRate: 0, creditDays: 30, mgmtBudget: 0, maintenanceHours: 0 },
    research = { expenditure: [0, 0, 0] },
    rawMaterials = { inventory: 0, order: { units: 0, supplier: 1, deliveries: 1 } },
    infoWanted = { otherCompanies: false, marketShares: false },
    autoOrderRawMaterials = false,
    updateState
  } = store;

  const updateSubState = (parent, field, val) => {
    updateState({ [parent]: { ...store[parent], [field]: val } });
  };

  const updateProduct = (idx, field, val) => {
    const newProducts = [...products];
    newProducts[idx] = { ...newProducts[idx], [field]: val };
    updateState({ products: newProducts });
  };

  const updateMarketing = (field, idx, val) => {
    const newVal = [...marketing[field]];
    newVal[idx] = parseInt(val) || 0;
    updateSubState('marketing', field, newVal);
  };

  const updateLogistics = (region, idx, val) => {
    const newVal = [...logistics[region]];
    newVal[idx] = parseInt(val) || 0;
    updateSubState('logistics', region, newVal);
  };

  const updateResearch = (idx, val) => {
    const newVal = [...research.expenditure];
    newVal[idx] = parseInt(val) || 0;
    updateSubState('research', 'expenditure', newVal);
  };

  return (
    <div className="win95-window w-full max-w-[950px] bg-sys-surface shadow-[2px_2px_0_rgba(0,0,0,0.5)] border-t-[#ffffff] border-l-[#ffffff] border-b-[#000000] border-r-[#000000]">
      <div className="win95-titlebar h-5 flex items-center px-1 bg-gradient-to-r from-sys-accent to-sys-accentLight">
        <span className="text-[10px] text-white font-bold uppercase">Decision Sheet - Simulation Input</span>
      </div>

      <div className="p-3 bg-sys-surface text-sys-text font-sans">
        {/* Header Top Panels */}
        <div className="flex gap-2 mb-3">
          {/* Simulation Data */}
          <div className="flex-1 win95-inset bg-sys-cyan border border-sys-borderLight p-1.5 shadow-[inset_1px_1px_0_#808080]">
            <div className="text-[11px] font-bold mb-2 uppercase">Simulation Data</div>
            <div className="flex items-center justify-between gap-2 text-[10px]">
              <label>Simulation Code <input className="win95-input w-14 h-4 text-center" value={simulationData?.code || ''} onChange={e => updateSubState('simulationData', 'code', e.target.value)} /></label>
              <label>Year: <input className="win95-input w-8 h-4 text-center" value={simulationData?.year || ''} onChange={e => updateSubState('simulationData', 'year', e.target.value)} /></label>
              <label>Quarter: <input className="win95-input w-8 h-4 text-center" value={simulationData?.quarter || ''} onChange={e => updateSubState('simulationData', 'quarter', e.target.value)} /></label>
            </div>
          </div>
          {/* Company Info */}
          <div className="flex-1 win95-inset bg-sys-peach border border-sys-borderLight p-1.5 shadow-[inset_1px_1px_0_#808080]">
            <div className="text-[11px] font-bold mb-1 uppercase text-center">Company Information</div>
            <div className="flex items-center justify-around text-center text-[10px]">
              <div><div>Group No.</div><input className="win95-input w-8 h-4 text-center text-sys-winRed font-bold" value={company?.companyNumber || '1'} onChange={e => updateSubState('company', 'companyNumber', e.target.value)} /></div>
              <div><div>Co. Number</div><input className="win95-input w-16 h-4 text-center" value={company?.companyId || ''} onChange={e => updateSubState('company', 'companyId', e.target.value)} /></div>
              <div><div>Identity No.</div><input className="win95-input w-24 h-4 text-center" value={company?.name || ''} onChange={e => updateSubState('company', 'name', e.target.value)} /></div>
              <div><div>Status</div><input className="win95-input w-8 h-4 text-center text-sys-winRed font-bold" value="2" readOnly /></div>
            </div>
          </div>
          {/* Branding Panel */}
          <div className="w-56 bg-black text-sys-teal p-1 flex items-center justify-center text-center border-2 border-sys-border inset-shadow">
            <span className="text-[11px] font-mono leading-tight font-bold text-blue-400">Topaz-vbe from<br />Edit Systems Ltd</span>
          </div>
        </div>

        <div className="flex gap-3">
          {/* LEFT SIDE */}
          <div className="flex-[1.2] flex flex-col gap-2">
            <div className="win95-inset bg-white/40 p-2 border border-sys-borderLight space-y-3">
              {/* Product Headers */}
              <div className="flex justify-end pr-2 text-[10px] font-bold text-sys-accent">
                <div className="w-12 text-center">Product 1</div>
                <div className="w-12 text-center ml-2">Product 2</div>
                <div className="w-12 text-center ml-2">Product 3</div>
              </div>

              {/* Improvements */}
              <div className="flex items-center text-[10px]">
                <div className="w-48 font-bold leading-tight">'Tick' to Implement Major<br />Product Improvements (if any):</div>
                <div className="flex-1 flex gap-2 pl-4 justify-end pr-2">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="w-12 flex justify-center">
                      <input type="checkbox" className="win95-checkbox w-3.5 h-3.5" checked={products[i]?.improvements || false} onChange={e => updateProduct(i, 'improvements', e.target.checked)} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Prices */}
              <div className="flex items-center text-[10px] font-bold">
                <div className="w-20">Prices (£'s):</div>
                <div className="flex-1 flex flex-col gap-1 ml-4">
                  <div className="flex items-center justify-between">
                    <div className="font-bold w-24">Export Market</div>
                    <div className="flex gap-2">
                      {[0, 1, 2].map(i => <input key={i} className="win95-input w-12 h-4 text-center text-sys-winRed font-bold" value={products[i]?.basePriceExport || 0} onChange={e => updateProduct(i, 'basePriceExport', parseInt(e.target.value) || 0)} />)}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-bold w-24">Home Markets</div>
                    <div className="flex gap-2">
                      {[0, 1, 2].map(i => <input key={i} className="win95-input w-12 h-4 text-center text-sys-blue font-bold" value={products[i]?.basePriceHome || 0} onChange={e => updateProduct(i, 'basePriceHome', parseInt(e.target.value) || 0)} />)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Promotion Expenditure */}
              <div className="flex text-[10px]">
                <div className="w-12 font-bold">Promotion<br />Exp:<br />(£'000)</div>
                <div className="flex-1 flex flex-col gap-1 ml-4">
                  <div className="flex items-center justify-between">
                    <div className="font-bold w-24">Trade Press</div>
                    <div className="flex gap-2">
                      {[0, 1, 2].map(i => <input key={i} className="win95-input w-12 h-4 text-center" value={(marketing?.tradePress || [0, 0, 0])[i]} onChange={e => updateMarketing('tradePress', i, e.target.value)} />)}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-bold w-24">Ad Support</div>
                    <div className="flex gap-2">
                      <input className="win95-input w-12 h-4 text-center text-sys-winRed font-bold" value={marketing?.adBudget || 0} onChange={e => updateSubState('marketing', 'adBudget', parseInt(e.target.value) || 0)} />
                      <input className="win95-input w-12 h-4 text-center" readOnly /><input className="win95-input w-12 h-4 text-center" readOnly />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="font-bold w-24">Merchandising</div>
                    <div className="flex gap-2">
                      <input className="win95-input w-12 h-4 text-center text-sys-blue font-bold" value={marketing?.narrativeCampaign || 0} onChange={e => updateSubState('marketing', 'narrativeCampaign', parseInt(e.target.value) || 0)} />
                      <input className="win95-input w-12 h-4 text-center" readOnly /><input className="win95-input w-12 h-4 text-center" readOnly />
                    </div>
                  </div>
                </div>
              </div>

              {/* Assembly Time */}
              <div className="flex items-center text-[10px] font-bold">
                <div className="w-48">Assembly Time: (Minutes)</div>
                <div className="flex-1 flex gap-2 justify-end pr-2">
                  {[0, 1, 2].map(i => <input key={i} className="win95-input w-12 h-4 text-center" value={products[i]?.assemblyTimeMinutes || 0} onChange={e => updateProduct(i, 'assemblyTimeMinutes', parseInt(e.target.value) || 0)} />)}
                </div>
              </div>
            </div>

            {/* Operations & Personnel */}
            <div className="win95-inset bg-white/40 p-2 border border-sys-borderLight space-y-2">
              <div className="flex items-center text-[10px] font-bold">
                <div className="w-20">Salespeople<br />Allocation</div>
                <div className="flex-1 flex justify-around">
                  {['export', 'south', 'west', 'north'].map(r => (
                    <label key={r} className="text-center">{r.toUpperCase()}<br /><input className="win95-input w-8 h-4 text-center text-sys-winRed font-bold" value={salesRegions?.[r]?.salespeople || 0} onChange={e => updateState({ salesRegions: { ...salesRegions, [r]: { ...salesRegions?.[r], salespeople: parseInt(e.target.value) || 0 } } })} /></label>
                  ))}
                </div>
              </div>

              <div className="flex items-center text-[9px] font-bold gap-4">
                <div className="flex-1 flex flex-col">
                  <span>Salespeople's Remuneration:</span>
                  <div className="flex gap-2 mt-1">
                    <label>Salary (£'00) <input className="win95-input w-10 h-4" value={hr?.remuneration?.salary || 0} onChange={e => updateState({ hr: { ...hr, remuneration: { ...hr.remuneration, salary: parseInt(e.target.value) || 0 } } })} /></label>
                    <label>% Commission <input className="win95-input w-8 h-4" value={hr?.remuneration?.commission || 0} onChange={e => updateState({ hr: { ...hr, remuneration: { ...hr.remuneration, commission: parseInt(e.target.value) || 0 } } })} /></label>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1">
                    <span>Assembly Wage rate:</span>
                    <input className="win95-input w-6 h-4 text-center" value={Math.floor(hr?.assemblyWage || 0)} onChange={e => updateSubState('hr', 'assemblyWage', (parseInt(e.target.value) || 0) + (hr?.assemblyWage % 1))} />
                    <span>.</span>
                    <input className="win95-input w-6 h-4 text-center" value={Math.round((hr?.assemblyWage % 1) * 100)} onChange={e => updateSubState('hr', 'assemblyWage', Math.floor(hr?.assemblyWage) + (parseInt(e.target.value) || 0) / 100)} />
                  </div>
                  <label>Shift level: <input className="win95-input w-6 h-4 text-center" value={hr?.shiftLevel || 1} onChange={e => updateSubState('hr', 'shiftLevel', parseInt(e.target.value) || 1)} /></label>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[9px] font-bold">
                <label>Mgmt Budget (£'000): <input className="win95-input w-10 h-4" value={financials?.mgmtBudget || 0} onChange={e => updateSubState('financials', 'mgmtBudget', parseInt(e.target.value) || 0)} /></label>
                <label>Maintenance hours: <input className="win95-input w-10 h-4" value={financials?.maintenanceHours || 0} onChange={e => updateSubState('financials', 'maintenanceHours', parseInt(e.target.value) || 0)} /></label>
                <label>Machines to Sell: <input className="win95-input w-10 h-4" value={assetActions?.machinesToSell || 0} onChange={e => updateState({ assetActions: { ...assetActions, machinesToSell: parseInt(e.target.value) || 0 } })} /></label>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex-1 flex flex-col gap-2">
            <div className="win95-inset bg-white/40 p-2 border border-sys-borderLight space-y-3">
              <div className="flex flex-col gap-1 text-[9px] font-bold">
                <div className="flex justify-between">
                  <label>Dividend Rate: <input className="win95-input w-8 h-4 ml-1" value={financials?.dividendRate || 0} onChange={e => updateSubState('financials', 'dividendRate', parseInt(e.target.value) || 0)} /></label>
                  <label>Credit Allowed: <input className="win95-input w-8 h-4 ml-1" value={financials?.creditDays || 30} onChange={e => updateSubState('financials', 'creditDays', parseInt(e.target.value) || 0)} /></label>
                </div>
                <div className="flex justify-between">
                  <label>Vans to Buy: <input className="win95-input w-8 h-4 ml-1 text-sys-winRed font-bold" value={assetActions?.vansToBuy || 0} onChange={e => updateState({ assetActions: { ...assetActions, vansToBuy: parseInt(e.target.value) || 0 } })} /></label>
                  <label>Vans to Sell: <input className="win95-input w-8 h-4 ml-1" value={assetActions?.vansToSell || 0} onChange={e => updateState({ assetActions: { ...assetActions, vansToSell: parseInt(e.target.value) || 0 } })} /></label>
                </div>
              </div>

              <div className="flex flex-col gap-1 text-[9px] font-bold border-t border-sys-border pt-1">
                <div className="text-sys-accent mb-1">Information Wanted:</div>
                <label className="flex items-center gap-2"><input type="checkbox" className="win95-checkbox" checked={infoWanted?.otherCompanies} onChange={e => updateSubState('infoWanted', 'otherCompanies', e.target.checked)} /> on Other Companies</label>
                <label className="flex items-center gap-2"><input type="checkbox" className="win95-checkbox" checked={infoWanted?.marketShares} onChange={e => updateSubState('infoWanted', 'marketShares', e.target.checked)} /> on Market Shares</label>
              </div>

              {/* Distribution Matrix */}
              <div className="flex flex-col gap-1 pt-1 border-t border-sys-border">
                <div className="text-[10px] font-bold text-center underline">Make and Deliver Products to:</div>
                {['export', 'south', 'west', 'north'].map(region => (
                  <div key={region} className="flex items-center text-[10px] font-bold">
                    <div className="w-24 leading-tight">{region.toUpperCase()} Area</div>
                    <div className="flex-1 flex justify-around">
                      {[0, 1, 2].map(i => <input key={i} className="win95-input w-10 h-4 text-center text-sys-winRed font-bold" value={(logistics?.[region] || [0, 0, 0])[i]} onChange={e => updateLogistics(region, i, e.target.value)} />)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center text-[10px] font-bold mt-1">
                <div className="w-48">Research Exp:(£'000)</div>
                <div className="flex-1 flex justify-around">
                  {[0, 1, 2].map(i => <input key={i} className="win95-input w-12 h-4 text-center text-sys-winRed font-bold" value={(research?.expenditure || [0, 0, 0])[i]} onChange={e => updateResearch(i, e.target.value)} />)}
                </div>
              </div>

              {/* HR & Supply Chain */}
              <div className="win95-inset bg-sys-bg/30 p-1 space-y-2 mt-2">
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <div className="w-20 text-sys-accent">Salespeople</div>
                  <div className="flex gap-2">
                    <label className="flex flex-col items-center">Rec.<input className="win95-input w-8 h-4 text-center" value={staffActions?.sales?.recruit || 0} onChange={e => updateState({ staffActions: { ...staffActions, sales: { ...staffActions.sales, recruit: parseInt(e.target.value) || 0 } } })} /></label>
                    <label className="flex flex-col items-center">Dis.<input className="win95-input w-8 h-4 text-center" value={staffActions?.sales?.dismiss || 0} onChange={e => updateState({ staffActions: { ...staffActions, sales: { ...staffActions.sales, dismiss: parseInt(e.target.value) || 0 } } })} /></label>
                    <label className="flex flex-col items-center">Tra.<input className="win95-input w-8 h-4 text-center" value={staffActions?.sales?.train || 0} onChange={e => updateState({ staffActions: { ...staffActions, sales: { ...staffActions.sales, train: parseInt(e.target.value) || 0 } } })} /></label>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <div className="w-20 text-sys-accent">Assembly</div>
                  <div className="flex gap-2">
                    <label className="flex flex-col items-center">Rec.<input className="win95-input w-8 h-4 text-center text-sys-winRed font-bold" value={staffActions?.assembly?.recruit || 0} onChange={e => updateState({ staffActions: { ...staffActions, assembly: { ...staffActions.assembly, recruit: parseInt(e.target.value) || 0 } } })} /></label>
                    <label className="flex flex-col items-center">Dis.<input className="win95-input w-8 h-4 text-center" value={staffActions?.assembly?.dismiss || 0} onChange={e => updateState({ staffActions: { ...staffActions, assembly: { ...staffActions.assembly, dismiss: parseInt(e.target.value) || 0 } } })} /></label>
                    <label className="flex flex-col items-center">Tra.<input className="win95-input w-8 h-4 text-center" value={staffActions?.assembly?.train || 0} onChange={e => updateState({ staffActions: { ...staffActions, assembly: { ...staffActions.assembly, train: parseInt(e.target.value) || 0 } } })} /></label>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1 pt-1">
                <div className="flex items-center justify-between text-[9px] font-bold">
                  <div className="w-24">Raw Material:</div>
                  <label className="text-center">Order<br /><input className="win95-input w-12 h-4 text-center text-sys-winRed font-bold" value={rawMaterials?.order?.units || 0} onChange={e => updateState({ rawMaterials: { ...rawMaterials, order: { ...rawMaterials?.order, units: parseInt(e.target.value) || 0 } } })} /></label>
                  <label className="text-center">Supp.<br /><input className="win95-input w-8 h-4 text-center" value={rawMaterials?.order?.supplier || 1} onChange={e => updateState({ rawMaterials: { ...rawMaterials, order: { ...rawMaterials.order, supplier: parseInt(e.target.value) || 1 } } })} /></label>
                  <label className="text-center">Del.<br /><input className="win95-input w-8 h-4 text-center" value={rawMaterials?.order?.deliveries || 1} onChange={e => updateState({ rawMaterials: { ...rawMaterials, order: { ...rawMaterials.order, deliveries: parseInt(e.target.value) || 1 } } })} /></label>
                </div>
                <label className="flex items-center gap-2 text-[9px] font-bold mt-1 text-sys-accent">
                  <input type="checkbox" className="win95-checkbox w-3 h-3" checked={autoOrderRawMaterials} onChange={e => updateState({ autoOrderRawMaterials: e.target.checked })} />
                  Auto-fill Inventory (Recommended)
                </label>
                <label className="text-[9px] font-bold">New Machines to Order: <input className="win95-input w-10 h-4 ml-2" value={assetActions?.machinesToOrder || 0} onChange={e => updateState({ assetActions: { ...assetActions, machinesToOrder: parseInt(e.target.value) || 0 } })} /></label>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions & Inventory Summary */}
        <div className="flex justify-between items-end mt-4 pt-2 border-t border-sys-border">
          <div className="flex gap-4">
            <div className="win95-inset bg-white/50 px-2 py-1 flex flex-col min-w-[120px]">
              <span className="text-[8px] font-bold uppercase text-sys-textMuted">RM Inventory</span>
              <span className="text-xs font-bold text-sys-accent">{Math.round(rawMaterials?.inventory || 0)} units</span>
            </div>
            <div className="win95-inset bg-white/50 px-2 py-1 flex flex-col min-w-[120px]">
              <span className="text-[8px] font-bold uppercase text-sys-textMuted">Total FG Stock</span>
              <span className="text-xs font-bold text-sys-blue">{(products || []).reduce((acc, p) => acc + (p?.inventory || 0), 0)} units</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="win95-button px-4 font-bold h-7 uppercase">PRINT SHEET</button>
            <button onClick={onAction} className="win95-button px-10 font-bold h-7 uppercase bg-sys-accent text-white">{actionLabel}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
