export function tickSimulation(state) {
  const updates = {};
  
  const { 
    cashInBank, 
    products, 
    hr, 
    assets, 
    assetActions,
    liabilities, 
    marketing, 
    salesRegions, 
    logistics,
    rawMaterials, 
    staffActions,
    stats,
    cumulativeFinancials,
    financials,
    research,
    day,
    autoOrderRawMaterials = false,
    isRefillingRM = false,
    ledger = []
  } = state;
  
  let dailyCashChange = 0;
  let dailyRevenue = 0;
  let dailyCOGS = 0;
  let dailyOPEX = 0;
  
  const newEvents = [];
  const logEvent = (msg, type) => newEvents.push({ day: day + 1, message: msg, type });
  
  const ledgerUpdates = [];
  const logLedger = (desc, account, debit, credit) => {
    if (debit > 0 || credit > 0) {
      ledgerUpdates.push({ id: Math.random().toString(36).substr(2, 9), day: day + 1, description: desc, account, debit: Math.round(debit), credit: Math.round(credit) });
    }
  };

  // 1. Process Staff Actions (Hiring/Firing) - Executed only on Day 0
  let currentEmployees = [...(hr?.employees || [])];
  if (day === 0) {
    const departments = ['sales', 'assembly'];
    departments.forEach(dept => {
      const { recruit = 0, dismiss = 0, train = 0 } = staffActions?.[dept] || {};
      const deptLabel = dept === 'sales' ? 'Sales' : 'Assembly';
      
      if (recruit > 0) logEvent(`HR: Onboarding ${recruit} new ${deptLabel} personnel.`, 'system');
      if (dismiss > 0) logEvent(`HR: Terminated ${dismiss} ${deptLabel} contracts.`, 'alert');
      if (train > 0) logEvent(`HR: Specialized training initiated for ${train} ${deptLabel} staff.`, 'success');

      for (let i = 0; i < recruit; i++) {
        currentEmployees.push({
          id: `emp-${Math.random().toString(36).substr(2, 5)}`,
          name: `Employee_${currentEmployees.length + 1}`,
          role: deptLabel === 'Sales' ? 'Account Manager' : 'Assembly Operator',
          department: deptLabel,
          monthlyPay: dept === 'sales' ? (hr?.remuneration?.salary || 2500) : (hr?.assemblyWage || 12) * 160
        });
      }
      for (let i = 0; i < dismiss; i++) {
        const idx = currentEmployees.findIndex(e => e.department === deptLabel);
        if (idx !== -1) currentEmployees.splice(idx, 1);
      }
    });
    updates.hr = { ...hr, employees: currentEmployees };
  } else {
    updates.hr = hr;
  }

  // 2. Smart Auto-Inventory (20% -> 60%)
  const RM_THRESHOLD_LOW = 2000; 
  const RM_TARGET_HIGH = 6000; 
  let currentRM = rawMaterials.inventory;
  let refilling = isRefillingRM;

  if (autoOrderRawMaterials) {
    if (!refilling && currentRM < RM_THRESHOLD_LOW) {
      refilling = true;
      logEvent(`SUPPLY: RM inventory critical (${Math.round((currentRM/10000)*100)}%). Auto-refill triggered.`, 'alert');
    }
    if (refilling) {
      if (currentRM < RM_TARGET_HIGH && cashInBank > 20000) {
        const orderQty = 1000;
        const cost = orderQty * 5;
        currentRM += orderQty;
        dailyCashChange -= cost;
        logLedger("Smart-Refill Procurement", "Raw Materials", cost, 0);
        logLedger("Smart-Refill Procurement", "Cash", 0, cost);
      } else {
        refilling = false;
        logEvent(`SUPPLY: RM target of 60% reached. Normal consumption resumed.`, 'success');
      }
    }
  }
  updates.isRefillingRM = refilling;

  // 3. Asset Transactions (Day 0)
  if (day === 0) {
    const vanCost = (assetActions?.vansToBuy || 0) * 15000;
    const vanProceeds = (assetActions?.vansToSell || 0) * 5000;
    const machineCost = (assetActions?.machinesToOrder || 0) * 40000;
    const machineProceeds = (assetActions?.machinesToSell || 0) * 10000;
    dailyCashChange -= (vanCost + machineCost);
    dailyCashChange += (vanProceeds + machineProceeds);
    updates.assets = {
      ...assets,
      vans: Math.max(0, assets.vans + (assetActions?.vansToBuy || 0) - (assetActions?.vansToSell || 0)),
      machines: Math.max(0, assets.machines + (assetActions?.machinesToOrder || 0) - (assetActions?.machinesToSell || 0))
    };
    if (vanCost > 0 || machineCost > 0) logEvent(`ASSETS: Acquired new equipment. Production capacity adjusted.`, 'system');
  } else {
    updates.assets = assets;
  }

  // 4. Daily Expenses
  const salesPersonnel = currentEmployees.filter(e => e.department === 'Sales').length;
  const assemblyPersonnel = currentEmployees.filter(e => e.department === 'Assembly').length;
  const dailySalesWages = (salesPersonnel * (hr?.remuneration?.salary || 2500)) / 90;
  const dailyAssemblyWages = (assemblyPersonnel * (hr?.assemblyWage || 12) * 8); 
  const dailyAdSpend = ((marketing?.adBudget || 0) + (marketing?.narrativeCampaign || 0)) / 30;
  const dailyResearch = (research?.expenditure || [0,0,0]).reduce((a, b) => a + b, 0) / 30;
  const dailyMgmt = (financials?.mgmtBudget || 0) / 30;
  dailyOPEX = (liabilities?.rent || 0)/30 + (liabilities?.loans || 0)/30 + dailySalesWages + dailyAssemblyWages + dailyAdSpend + dailyResearch + dailyMgmt;
  dailyCashChange -= dailyOPEX;

  // 5. Production Phase
  const maintShortfall = Math.max(0, (updates.assets.machines * 2) - (financials?.maintenanceHours || 0));
  const machineEfficiency = 1 - (maintShortfall / ((updates.assets.machines * 2) || 1) * 0.5); 
  const machineMultiplier = 1 + ((updates.assets.machines || 0) * 0.1 * machineEfficiency); 
  const trainingBoost = 1 + ((state.staffActions?.assembly?.train || 0) * 0.01);
  const rmPerProduct = Math.floor(currentRM / products.length);

  const updatedProducts = products.map(p => {
    const assemblyTimeMinutes = p.assemblyTimeMinutes || 120;
    const capacityMinutes = (assemblyPersonnel / products.length) * 480 * machineMultiplier * (hr?.shiftLevel || 1) * trainingBoost;
    const capacityUnits = Math.floor(capacityMinutes / assemblyTimeMinutes);
    const productionLimit = Math.min(capacityUnits, Math.floor(rmPerProduct / 10)); 
    currentRM -= productionLimit * 10;
    if (day % 10 === 0 && productionLimit > 0) logEvent(`PROD: ${p.name} assembly line reporting ${productionLimit} units today.`, 'info');
    return { ...p, inventory: p.inventory + productionLimit };
  });

  // 6. Sales & Logistics
  const regions = ['export', 'north', 'south', 'west'];
  let totalUnitsSold = 0;
  const salesBoost = 1 + ((hr?.remuneration?.commission || 0) * 0.02);

  const finalProducts = updatedProducts.map((p, pIdx) => {
    let pUnitsSold = 0;
    let pRevenue = 0;
    regions.forEach(region => {
      const delivered = (logistics?.[region] || [0,0,0])[pIdx] || 0; 
      const demandBase = (1 + ((marketing?.adBudget || 0)/5000)) * (1 + ((salesRegions?.[region]?.salespeople || 0) * 0.2 * salesBoost));
      const potentialSales = Math.floor(demandBase * (stats.brandSentiment/50) * (5 + Math.random() * 5));
      const actualSales = Math.min(potentialSales, p.inventory - pUnitsSold, delivered);
      pUnitsSold += actualSales;
      const price = region === 'export' ? p.basePriceExport : p.basePriceHome;
      pRevenue += actualSales * price;
      if (day % 15 === 0 && actualSales > 5) logEvent(`SALES: Strong demand for ${p.name} in ${region.toUpperCase()}.`, 'success');
    });
    if (pUnitsSold > 0) {
      const totalCOGS = pUnitsSold * (50 + (p.basePriceHome * 0.1));
      dailyCOGS += totalCOGS;
    }
    dailyRevenue += pRevenue;
    totalUnitsSold += pUnitsSold;
    return { ...p, inventory: p.inventory - pUnitsSold };
  });

  dailyCashChange += dailyRevenue;

  // 7. Random Market Events
  if (day % 20 === 0) {
    const events = [
      "MARKET: Competitor lowered prices in Home market.",
      "MACRO: Industry report shows 2% growth in consumer electronics.",
      "SOCIAL: Influencer review of Product 2 trending on social media.",
      "SYSTEM: Server maintenance completed for regional sales offices."
    ];
    logEvent(events[Math.floor(Math.random() * events.length)], 'info');
  }

  // 8. Final Updates
  updates.cashInBank = cashInBank + dailyCashChange;
  updates.products = finalProducts;
  updates.rawMaterials = { ...rawMaterials, inventory: currentRM };
  updates.stats = { 
    ...stats, 
    brandSentiment: Math.max(0, Math.min(100, stats.brandSentiment + (dailyResearch/1000) + (dailyMgmt/5000) - 0.03)),
    marketShare: Math.max(0, Math.min(100, (totalUnitsSold / 200) * 100))
  };
  updates.cumulativeFinancials = {
    revenue: (cumulativeFinancials?.revenue || 0) + dailyRevenue,
    cogs: (cumulativeFinancials?.cogs || 0) + dailyCOGS,
    opex: (cumulativeFinancials?.opex || 0) + dailyOPEX
  };
  updates.newsFeed = [...(newEvents.reverse()), ...(state.newsFeed || [])].slice(0, 100);
  updates.ledger = [...ledger, ...ledgerUpdates];
  
  return updates;
}