"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type ArenaType = "defi" | "games" | "prediction";
export type BattleStatus = "In Progress" | "Completed" | "Pending";

export interface Battle {
  id: string;
  arena: ArenaType;
  modelA: {
    id: string;
    name: string;
    score: number;
  };
  modelB: {
    id: string;
    name: string;
    score: number;
  };
  status: BattleStatus;
  progress: number;
  startTime: number;
  duration: number;
  reward?: string;
  winner?: string;
}

export interface Model {
  id: string;
  name: string;
  category: ArenaType;
  author: string;
  battles: number;
  wins: number;
  winRate: number;
  status: "Active" | "Available" | "In Battle";
  lastBattle?: string;
}

export interface User {
  address: string;
  connected: boolean;
  balance: string;
}

interface StoreContextType {
  battles: Battle[];
  models: Model[];
  user: User;
  activeBattle: Battle | null;
  addBattle: (arena: ArenaType, modelAId: string, modelBId: string) => void;
  updateBattle: (id: string, updates: Partial<Battle>) => void;
  watchBattle: (id: string) => void;
  connectWallet: () => void;
  searchModels: (query: string) => Model[];
  filterModelsByArena: (arena?: ArenaType) => Model[];
  getAvailableModels: (arena: ArenaType) => Model[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Demo data
const initialModels: Model[] = [
  {
    id: "1",
    name: "AlphaTrader v2.1",
    category: "defi",
    author: "0x1234...5678",
    battles: 45,
    wins: 32,
    winRate: 71,
    status: "Active",
  },
  {
    id: "2",
    name: "TacticMaster AI",
    category: "games",
    author: "0xabcd...efgh",
    battles: 28,
    wins: 19,
    winRate: 68,
    status: "Active",
  },
  {
    id: "3",
    name: "BetaStrat v1.8",
    category: "defi",
    author: "0x9876...5432",
    battles: 132,
    wins: 89,
    winRate: 67,
    status: "Available",
  },
  {
    id: "4",
    name: "OracleNet v2.0",
    category: "prediction",
    author: "0xfedc...ba98",
    battles: 95,
    wins: 71,
    winRate: 75,
    status: "Available",
  },
  {
    id: "5",
    name: "StrategyBot Pro",
    category: "games",
    author: "0x2468...1357",
    battles: 156,
    wins: 98,
    winRate: 63,
    status: "Available",
  },
];

const initialBattles: Battle[] = [
  {
    id: "b1",
    arena: "defi",
    modelA: { id: "1", name: "AlphaTrader v2.1", score: 52 },
    modelB: { id: "3", name: "BetaStrat v1.8", score: 48 },
    status: "In Progress",
    progress: 67,
    startTime: Date.now() - 3600000,
    duration: 7200000,
  },
  {
    id: "b2",
    arena: "games",
    modelA: { id: "2", name: "TacticMaster AI", score: 85 },
    modelB: { id: "5", name: "StrategyBot Pro", score: 15 },
    status: "In Progress",
    progress: 89,
    startTime: Date.now() - 5400000,
    duration: 7200000,
  },
  {
    id: "b3",
    arena: "prediction",
    modelA: { id: "4", name: "OracleNet v2.0", score: 68 },
    modelB: { id: "3", name: "BetaStrat v1.8", score: 32 },
    status: "Completed",
    progress: 100,
    startTime: Date.now() - 86400000,
    duration: 7200000,
    reward: "2.5 SUI",
    winner: "OracleNet v2.0",
  },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [battles, setBattles] = useState<Battle[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sui-arena-battles");
      return saved ? JSON.parse(saved) : initialBattles;
    }
    return initialBattles;
  });
  const [models] = useState<Model[]>(() => {
    return initialModels;
  });
  const [user, setUser] = useState<User>({
    address: "",
    connected: false,
    balance: "0",
  });
  const [activeBattle, setActiveBattle] = useState<Battle | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sui-arena-battles", JSON.stringify(battles));
    }
  }, [battles]);

  // Note: Models are static for demo purposes

  // Auto-update battle progress
  useEffect(() => {
    const interval = setInterval(() => {
      setBattles((prev) =>
        prev.map((battle) => {
          if (battle.status === "In Progress") {
            const elapsed = Date.now() - battle.startTime;
            const progress = Math.min((elapsed / battle.duration) * 100, 100);

            if (progress >= 100) {
              const winner =
                battle.modelA.score > battle.modelB.score
                  ? battle.modelA.name
                  : battle.modelB.score > battle.modelA.score
                  ? battle.modelB.name
                  : "Draw";
              const reward =
                winner !== "Draw"
                  ? `${(Math.random() * 5 + 1).toFixed(1)} SUI`
                  : "0 SUI";

              return { ...battle, status: "Completed", progress: 100, winner, reward };
            }

            // Randomly adjust scores during battle
            if (Math.random() > 0.7) {
              const changeA = Math.random() > 0.5 ? 1 : -1;
              const changeB = -changeA;
              return {
                ...battle,
                progress,
                modelA: {
                  ...battle.modelA,
                  score: Math.max(0, battle.modelA.score + changeA),
                },
                modelB: {
                  ...battle.modelB,
                  score: Math.max(0, battle.modelB.score + changeB),
                },
              };
            }

            return { ...battle, progress };
          }
          return battle;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const addBattle = (arena: ArenaType, modelAId: string, modelBId: string) => {
    const modelA = models.find((m) => m.id === modelAId);
    const modelB = models.find((m) => m.id === modelBId);

    if (!modelA || !modelB) return;

    const newBattle: Battle = {
      id: `b${Date.now()}`,
      arena,
      modelA: { id: modelA.id, name: modelA.name, score: 50 },
      modelB: { id: modelB.id, name: modelB.name, score: 50 },
      status: "In Progress",
      progress: 0,
      startTime: Date.now(),
      duration: 300000 + Math.random() * 420000, // 5-12 minutes
    };

    setBattles((prev) => [newBattle, ...prev]);
    setActiveBattle(newBattle);
  };

  const updateBattle = (id: string, updates: Partial<Battle>) => {
    setBattles((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  };

  const watchBattle = (id: string) => {
    const battle = battles.find((b) => b.id === id);
    if (battle) {
      setActiveBattle(battle);
    }
  };

  const connectWallet = () => {
    setUser({
      address: "0x1234...5678",
      connected: true,
      balance: "12.5",
    });
  };

  const searchModels = (query: string) => {
    if (!query) return models;
    return models.filter(
      (m) =>
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.author.toLowerCase().includes(query.toLowerCase())
    );
  };

  const filterModelsByArena = (arena?: ArenaType) => {
    if (!arena) return models;
    return models.filter((m) => m.category === arena);
  };

  const getAvailableModels = (arena: ArenaType) => {
    return models.filter((m) => m.category === arena && m.status !== "In Battle");
  };

  return (
    <StoreContext.Provider
      value={{
        battles,
        models,
        user,
        activeBattle,
        addBattle,
        updateBattle,
        watchBattle,
        connectWallet,
        searchModels,
        filterModelsByArena,
        getAvailableModels,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
}
