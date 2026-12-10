"use client";

import React from "react";
import { useApp } from "./context/AppContext";

export default function Dashboard() {
  const { credits } = useApp();

  return (
    <div className="flex flex-col w-full h-full bg-[#0a0a0a] overflow-y-auto">
      
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] sticky top-0 z-10 shrink-0">
        <h1 className="text-xl font-semibold text-white font-outfit">Welcome back, Alex</h1>
        <div className="ml-auto bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full flex items-center gap-2">
          <span className="text-blue-500">⚡</span>
          <span className="text-white font-medium text-sm">{credits} Credits</span>
        </div>
      </header>

      <div className="p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Hero Banner */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(59,130,246,0.2)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full border-[20px] border-white"></div>
              <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full border-[30px] border-white"></div>
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 backdrop-blur-sm">
                ✨ High-Converting Data
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-sm font-outfit">
                Fuel your agency's growth
              </h2>
              <p className="text-blue-100 mb-8 font-medium text-lg max-w-xl mx-auto">
                Scrape thousands of verified contractor leads for your Meta Ads campaigns or cold calling outreach.
              </p>
              <a href="/scrape" className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-xl hover:bg-blue-50 transition-all hover:scale-105 shadow-lg font-outfit">
                Start Scraping &rarr;
              </a>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white font-outfit">Your numbers</h3>
                <a href="/leads" className="text-sm text-zinc-400 hover:text-white transition-colors">See all ↗</a>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 rounded-lg hover:bg-zinc-800/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-blue-400 text-lg">📚</div>
                    <div>
                      <p className="text-white font-medium">Leads Generated</p>
                      <p className="text-xs text-zinc-500">across all lists</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg font-outfit">2,000</p>
                    <p className="text-xs text-zinc-500">this week</p>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg hover:bg-zinc-800/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-blue-400 text-lg">⚡</div>
                    <div>
                      <p className="text-white font-medium">Credits used</p>
                      <p className="text-xs text-zinc-500">all time</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg font-outfit">2,000</p>
                    <p className="text-xs text-zinc-500">1.0 per lead</p>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 rounded-lg hover:bg-zinc-800/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-blue-400 text-lg">📍</div>
                    <div>
                      <p className="text-white font-medium">States Targeted</p>
                      <p className="text-xs text-zinc-500">active campaigns</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg font-outfit">4</p>
                    <p className="text-xs text-zinc-500">states selected</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white font-outfit">Recent Activity</h3>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border border-zinc-800 border-dashed rounded-lg bg-[#0a0a0a]">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mb-4">
                  <span className="text-zinc-500 text-xl">📭</span>
                </div>
                <p className="text-zinc-400 font-medium mb-1">No recent activity</p>
                <p className="text-sm text-zinc-600">Your scraped lists will appear here.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}