import React from "react";

export default function Dashboard() {
  return (
    <div className="flex flex-col w-full h-full">
      
      {/* Top Header */}
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a]">
        <h1 className="text-xl font-semibold text-white">Welcome back, Alex</h1>
        <div className="ml-auto bg-zinc-900 border border-zinc-700 px-4 py-1.5 rounded-full flex items-center gap-2">
          <span className="text-blue-500">⚡</span>
          <span className="text-white font-medium">300 Credits</span>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Hero Banner */}
          <div className="bg-blue-500 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-lg shadow-blue-500/20">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium mb-4">
              ✨ Insights
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">300 roofing contractors<br/>you can text</h2>
            <p className="text-blue-100 mb-6 font-medium">1 credit a lead. They arrive as they're found.</p>
            <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2">
              Get 300 roofing contractors &rarr;
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Your Numbers */}
            <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white">Your numbers</h3>
                <button className="text-sm text-zinc-400 hover:text-white">See all ↗</button>
              </div>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500 text-xl">📚</span>
                    <div>
                      <p className="text-white font-medium">Leads</p>
                      <p className="text-xs text-zinc-500">across 0 lists</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">0</p>
                    <p className="text-xs text-zinc-500">nothing this week</p>
                  </div>
                </div>

                <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500 text-xl">⚡</span>
                    <div>
                      <p className="text-white font-medium">Credits used</p>
                      <p className="text-xs text-zinc-500">all time</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">0</p>
                    <p className="text-xs text-zinc-500">0.2 per lead</p>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-500 text-xl">📍</span>
                    <div>
                      <p className="text-white font-medium">Areas</p>
                      <p className="text-xs text-zinc-500">of 82 areas</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">0</p>
                    <p className="text-xs text-zinc-500">0% of the map</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coverage Map Placeholder */}
            <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white">Coverage</h3>
                <span className="text-sm text-zinc-500">0/82</span>
              </div>
              <div className="flex-1 bg-[#0a0a0a] rounded-lg border border-zinc-800 flex items-center justify-center min-h-[200px]">
                <p className="text-zinc-600">Map rendering placeholder</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}