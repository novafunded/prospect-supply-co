"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type AppContextType = {
  credits: number;
  deductCredits: (amount: number) => void;
  addCredits: (amount: number) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [credits, setCredits] = useState(300);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCredits = localStorage.getItem("prospect_credits");
    if (savedCredits) {
      setCredits(Number(savedCredits));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("prospect_credits", credits.toString());
    }
  }, [credits, isLoaded]);

  const deductCredits = (amount: number) => {
    setCredits((prev) => Math.max(0, prev - amount));
  };

  const addCredits = (amount: number) => {
    setCredits((prev) => prev + amount);
  };

  return (
    <AppContext.Provider value={{ credits, deductCredits, addCredits }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}