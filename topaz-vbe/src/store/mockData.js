export const initialMockState = {
  company: {
    name: 'Topaz Systems Inc.',
    budget: 500000,
    companyNumber: 'COMP-7781',
    companyId: 'TZ-992',
  },
  cashInBank: 500000,
  targetDays: 90,
  hr: {
    employees: [
      { id: '1', name: 'Alice Smith', department: 'Management', monthlyPay: 8000, role: 'CEO' },
      { id: '2', name: 'Bob Jones', department: 'Assembly', monthlyPay: 3000, role: 'Worker' },
      { id: '3', name: 'Charlie Day', department: 'Sales', monthlyPay: 4000, role: 'Salesperson' },
      { id: '4', name: 'Diana Prince', department: 'R&D', monthlyPay: 6000, role: 'Engineer' },
      { id: '5', name: 'Eve Adams', department: 'Marketing', monthlyPay: 5000, role: 'Marketer' },
    ],
  },
  products: [
    { id: 'p1', name: 'Topaz Alpha', basePriceHome: 500, basePriceExport: 600, targetProfitPct: 30, assemblyTimeHours: 10, inventory: 50 },
    { id: 'p2', name: 'Topaz Beta', basePriceHome: 800, basePriceExport: 950, targetProfitPct: 40, assemblyTimeHours: 20, inventory: 20 },
  ],
  assets: {
    vans: 2,
    machines: 5,
    realEstate: 1, // 1 rented facility
  },
  liabilities: {
    rent: 10000,
    maintenanceHours: 40,
    loans: 0,
  },
  rawMaterials: {
    inventory: 500,
    pendingOrders: [],
  },
  marketing: {
    adBudget: 5000,
    narrativeCampaign: 2000,
  },
  salesRegions: {
    export: { salespeople: 1, commission: 5 },
    north: { salespeople: 1, commission: 5 },
    south: { salespeople: 0, commission: 5 },
    west: { salespeople: 0, commission: 5 },
  },
  stats: {
    brandSentiment: 50,
    marketShare: 10,
  },
  history: [],
  newsFeed: [
    { day: 0, message: "Topaz Systems Inc. officially incorporated.", type: "system" }
  ]
};
