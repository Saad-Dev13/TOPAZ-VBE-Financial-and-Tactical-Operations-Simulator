import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSimulationStore = create(
  persist(
    (set, get) => ({
      // --- Metadata ---
      isConfigured: false,
      day: 0,
      targetDays: 90,
      simulationSpeed: 1000,
      isSimulating: false,
      
      // --- Core Data (Top Panels) ---
      simulationData: { code: 'VBE-95', year: '2026', quarter: '1' },
      company: { name: 'TOPAZ CORP', companyNumber: '1', companyId: 'C101' },
      
      // --- Decision Matrix (Functional Fields) ---
      products: [
        { id: 'p1', name: 'Product 1', basePriceHome: 500, basePriceExport: 550, assemblyTimeMinutes: 120, inventory: 50, improvements: false },
        { id: 'p2', name: 'Product 2', basePriceHome: 800, basePriceExport: 850, assemblyTimeMinutes: 180, inventory: 30, improvements: false },
        { id: 'p3', name: 'Product 3', basePriceHome: 1200, basePriceExport: 1300, assemblyTimeMinutes: 300, inventory: 10, improvements: false },
      ],
      
      marketing: {
        tradePress: [0, 0, 0],
        adBudget: 0, 
        narrativeCampaign: 0, 
      },
      
      salesRegions: {
        export: { salespeople: 0 },
        south: { salespeople: 0 },
        west: { salespeople: 0 },
        north: { salespeople: 0 },
      },

      hr: {
        assemblyWage: 12.00,
        shiftLevel: 1,
        remuneration: { salary: 2500, commission: 5 }, // Quarterly Salary & % Commission
      },
      
      staffActions: {
        sales: { recruit: 0, dismiss: 0, train: 0 },
        assembly: { recruit: 0, dismiss: 0, train: 0 },
      },
      
      logistics: {
        export: [0, 0, 0],
        south: [0, 0, 0],
        west: [0, 0, 0],
        north: [0, 0, 0],
      },
      
      research: {
        expenditure: [0, 0, 0],
      },
      
      rawMaterials: {
        inventory: 1000,
        order: { units: 0, supplier: 1, deliveries: 1 },
      },
      
      assets: { vans: 5, machines: 10, realEstate: 1 },
      assetActions: {
        vansToBuy: 0,
        vansToSell: 0,
        machinesToOrder: 0,
        machinesToSell: 0
      },
      
      financials: {
        dividendRate: 0,
        creditDays: 30,
        mgmtBudget: 0,
        maintenanceHours: 40,
      },

      infoWanted: {
        otherCompanies: false,
        marketShares: false
      },

      autoOrderRawMaterials: false,
      isRefillingRM: false,

      // --- Stats & History ---
      stats: { brandSentiment: 50, marketShare: 5 },
      cashInBank: 1000000,
      cumulativeFinancials: { revenue: 0, cogs: 0, opex: 0 },
      history: [],
      newsFeed: [],
      ledger: [],

      // --- Actions ---
      updateState: (newState) => set((state) => ({ ...state, ...newState })),
      
      applyTick: (newStateUpdates) => set((state) => {
        const nextDay = state.day + 1;
        const newHistoryEntry = {
          day: nextDay,
          cash: newStateUpdates.cashInBank || state.cashInBank,
          revenue: (newStateUpdates.cumulativeFinancials?.revenue || 0) - (state.cumulativeFinancials.revenue || 0),
          brandSentiment: newStateUpdates.stats?.brandSentiment || state.stats.brandSentiment,
          marketShare: newStateUpdates.stats?.marketShare || state.stats.marketShare
        };
        
        return {
          ...newStateUpdates,
          day: nextDay,
          history: [...state.history, newHistoryEntry],
          ledger: newStateUpdates.ledger || state.ledger
        };
      }),
      
      addNews: (message, type = 'info') => set((state) => ({
        newsFeed: [{ day: state.day, message, type }, ...state.newsFeed].slice(0, 100)
      })),
      
      toggleSimulation: () => set((state) => ({ isSimulating: !state.isSimulating })),
      pauseSimulation: () => set({ isSimulating: false }),
      setSimulationSpeed: (fn) => set((state) => ({ 
        simulationSpeed: typeof fn === 'function' ? fn(state.simulationSpeed) : fn 
      })),

      resetSimulation: () => set({ 
        day: 0, isSimulating: false, history: [], newsFeed: [], ledger: [], 
        cumulativeFinancials: { revenue: 0, cogs: 0, opex: 0 },
        cashInBank: 1000000,
        stats: { brandSentiment: 50, marketShare: 5 }
      }),

      autoFillMockData: () => set({
        isConfigured: true,
        simulationData: { code: 'VBE-DEMO', year: '2026', quarter: '1' },
        company: { name: 'TOPAZ CORP', companyNumber: '1', companyId: 'C101' },
        cashInBank: 1000000,
        products: [
          { id: 'p1', name: 'Product 1', basePriceHome: 500, basePriceExport: 550, assemblyTimeMinutes: 120, inventory: 50, improvements: false },
          { id: 'p2', name: 'Product 2', basePriceHome: 800, basePriceExport: 850, assemblyTimeMinutes: 180, inventory: 30, improvements: false },
          { id: 'p3', name: 'Product 3', basePriceHome: 1200, basePriceExport: 1300, assemblyTimeMinutes: 300, inventory: 10, improvements: false },
        ],
        hr: {
          assemblyWage: 12.00,
          shiftLevel: 1,
          remuneration: { salary: 25, commission: 5 },
          employees: Array(30).fill({ department: 'Assembly', monthlyPay: 2000 })
        },
        logistics: {
          export: [10, 10, 10], south: [10, 10, 10], west: [10, 10, 10], north: [10, 10, 10],
        },
        rawMaterials: { inventory: 1000, order: { units: 0, supplier: 1, deliveries: 1 } },
        assets: { vans: 5, machines: 10, realEstate: 1 },
      })
    }),
    { name: 'topaz-vbe-storage' }
  )
);