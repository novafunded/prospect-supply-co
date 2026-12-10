"use client";

import { Inter, Outfit } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { createContext, useContext, useState, useEffect } from "react";
import PageTransition from "./components/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

type AppContextType = {
  credits: number;
  deductCredits: (amount: number) => void;
  addCredits: (amount: number) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

function AppProvider({ children }: { children: React.ReactNode }) {
  const [credits, setCredits] = useState(300);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCredits = localStorage.getItem("prospect_credits");
    if (savedCredits) setCredits(Number(savedCredits));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) localStorage.setItem("prospect_credits", credits.toString());
  }, [credits, isLoaded]);

  const deductCredits = (amount: number) => setCredits((prev) => Math.max(0, prev - amount));
  const addCredits = (amount: number) => setCredits((prev) => prev + amount);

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Inline fallback styles to replace globals.css if it fails to load */}
        <style>{`
          body { background-color: #0a0a0a; color: #fafafa; margin: 0; padding: 0; box-sizing: border-box; }
        `}</style>
      </head>
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-[#0a0a0a] text-zinc-50 antialiased flex h-screen w-full overflow-hidden`}>
        <AppProvider>
          <LayoutContent>{children}</LayoutContent>
        </AppProvider>
      </body>
    </html>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { credits } = useApp();

  const navItems = [
    { name: "Dashboard", href: "/" },
    { name: "Search Leads", href: "/scrape" },
    { name: "My Leads", href: "/leads" },
    { name: "Billing & Credits", href: "/billing" },
    { name: "Account Settings", href: "/settings" },
  ];

  return (
    <>
      <aside className="w-64 border-r border-zinc-800 bg-[#0a0a0a] flex flex-col shrink-0 z-20">
        <div className="h-16 flex items-center px-6 border-b border-zinc-800">
          <Link href="/" className="text-xl font-bold tracking-tight text-white hover:opacity-80 transition-opacity font-outfit">
            Prospect <span className="text-blue-500">Supply Co</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`block px-4 py-2.5 rounded-md font-medium text-sm transition-all duration-200 ${
                  isActive 
                    ? "bg-zinc-800/80 text-white shadow-[inset_2px_0_0_0_#3b82f6]" 
                    : "text-zinc-400 hover:bg-zinc-800/30 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center justify-between mb-4 bg-zinc-900 border border-zinc-800 rounded-lg p-3">
            <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Credits</span>
            <span className="text-white font-bold flex items-center gap-1 font-outfit">
              <span className="text-blue-500">⚡</span> {credits}
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold shadow-[0_0_15px_rgba(59,130,246,0.5)] font-outfit">A</div>
            <div>
              <p className="text-sm font-medium text-white">Alex</p>
              <p className="text-xs text-zinc-500">Agency Owner</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-hidden relative bg-[#0a0a0a]">
        <PageTransition>
          {children}
        </PageTransition>
      </main>
    </>
  );
}