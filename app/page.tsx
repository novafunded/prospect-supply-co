"use client";

import React from "react";
import { useApp } from "./context/AppContext";

export default function Dashboard() {
  const { credits } = useApp();

  return (
    <div className="flex flex-col w-full h-full bg-[#0a0a0a]">
      
      {/* Top Header */}
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] sticky top-0 z-10">
        <h1 className="text-xl font-semibold text-white">Welcome back, Alex</h1>
        <div className="ml-auto bg-zinc-900 border border-zinc-700 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-[0_0_10px_rgba(59,130,246,0.1)]">
          <span className="text-blue-500">⚡</span>
          <span className="text-white font-medium">{credits} Credits</span>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Hero Banner */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(59,130,246,0.2)] relative overflow-hidden">
            {/* Decorative background circles */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full border-[20px] border-white"></div>
              <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full border-[30px] border-white"></div>
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 backdrop-blur-sm">
                ✨ Insights
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-sm">
                300 roofing contractors<br/>you can text
              </h2>
              <p className="text-blue-100 mb-8 font-medium text-lg">1 credit a lead. They arrive as they're found.</p>
              <a href="/scrape" className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-blue-50 transition-all hover:scale-105 shadow-lg">
                Get 300 roofing contractors &rarr;
              </a>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Your Numbers */}
            <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white">Your numbers</h3>
                <a href="/leads" className="text-sm text-zinc-400 hover:text-white transition-colors">See all ↗</a>
              </div>
              
              <div className="space-y-2">
                {/* Stat Item 1 */}
                <div className="flex justify-between items-center p-3 rounded-lg hover:bg-zinc-800/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-blue-400 text-lg">📚</div>
                    <div>
                      <p className="text-white font-medium">Leads</p>
                      <p className="text-xs text-zinc-500">across 1 list</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">50</p>
                    <p className="text-xs text-zinc-500">this week</p>
                  </div>
                </div>

                {/* Stat Item 2 */}
                <div className="flex justify-between items-center p-3 rounded-lg hover:bg-zinc-800/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-blue-400 text-lg">⚡</div>
                    <div>
                      <p className="text-white font-medium">Credits used</p>
                      <p className="text-xs text-zinc-500">all time</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">50</p>
                    <p className="text-xs text-zinc-500">0.2 per lead</p>
                  </div>
                </div>

                {/* Stat Item 3 */}
                <div className="flex justify-between items-center p-3 rounded-lg hover:bg-zinc-800/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-blue-400 text-lg">📍</div>
                    <div>
                      <p className="text-white font-medium">Areas</p>
                      <p className="text-xs text-zinc-500">of 82 areas</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">1</p>
                    <p className="text-xs text-zinc-500">1% of the map</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coverage Map Placeholder */}
            <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white">Coverage</h3>
                <span className="text-sm text-zinc-500">1/82</span>
              </div>
              
              {/* Map Graphic Placeholder */}
              <div className="flex-1 bg-[#0a0a0a] rounded-lg border border-zinc-800 flex items-center justify-center min-h-[250px] relative overflow-hidden group">
                {/* Faux Map Lines */}
                <div className="absolute inset-0 opacity-20">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <path d="M 0 100 Q 150 150 300 100 T 600 100" stroke="#3b82f6" strokeWidth="2" fill="none" />
                    <path d="M 100 0 Q 150 150 100 300 T 100 600" stroke="#3b82f6" strokeWidth="2" fill="none" />
                  </svg>
                </div>
                <div className="relative z-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-blue-400 text-2xl animate-pulse">📍</span>
                  </div>
                  <p className="text-zinc-400 font-medium">Austin, TX mapped</p>
                  <p className="text-xs text-zinc-600">Map visualization coming soon</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}