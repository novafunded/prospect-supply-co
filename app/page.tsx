import React from "react";

export default function Dashboard() {
  return (
    <div className="flex h-screen w-full bg-zinc-950 text-zinc-100 font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-zinc-800 bg-zinc-900 flex flex-col">
        {/* Logo Area */}
        <div className="h-16 flex items-center px-6 border-b border-zinc-800">
          <span className="text-lg font-bold tracking-tight text-white">
            Prospect <span className="text-blue-500">Supply Co</span>
          </span>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block px-4 py-2.5 rounded-md bg-zinc-800/50 text-white font-medium">
            Dashboard
          </a>
          <a href="#" className="block px-4 py-2.5 rounded-md text-zinc-400 hover:bg-zinc-800/30 hover:text-white transition-colors">
            Lead Lists
          </a>
          <a href="#" className="block px-4 py-2.5 rounded-md text-zinc-400 hover:bg-zinc-800/30 hover:text-white transition-colors">
            Billing & Credits
          </a>
          <a href="#" className="block px-4 py-2.5 rounded-md text-zinc-400 hover:bg-zinc-800/30 hover:text-white transition-colors">
            Whitelabel
          </a>
          <a href="#" className="block px-4 py-2.5 rounded-md text-zinc-400 hover:bg-zinc-800/30 hover:text-white transition-colors">
            Settings
          </a>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-zinc-950">
          <h1 className="text-xl font-semibold text-white">Welcome back, Alex</h1>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">
          
          <div className="max-w-6xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Overview</h2>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1 */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-medium text-zinc-400 mb-2">Credits Remaining</h3>
                <p className="text-3xl font-bold text-white">2,000</p>
                <p className="text-xs text-blue-500 mt-2">Expires in 30 days</p>
              </div>

              {/* Card 2 */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-medium text-zinc-400 mb-2">Leads Exported</h3>
                <p className="text-3xl font-bold text-white">0</p>
                <p className="text-xs text-zinc-500 mt-2">This month</p>
              </div>

              {/* Card 3 */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-medium text-zinc-400 mb-2">Verified Emails</h3>
                <p className="text-3xl font-bold text-white">100%</p>
                <p className="text-xs text-zinc-500 mt-2">Zero bounce guarantee</p>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}