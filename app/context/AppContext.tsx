"use client";

import React, { createContext, useContext, useState } from "react";

type AppContextType = {
  credits: number;
  deductCredits: (amount: number) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Starting with 300 credits like your screenshot
  const [credits, setCredits] = useState(300);

  const deductCredits = (amount: number) => {
    setCredits((prev) => Math.max(0, prev - amount));
  };

  return (
    <AppContext.Provider value={{ credits, deductCredits }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}