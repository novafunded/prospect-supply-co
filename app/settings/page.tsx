"use client";

import React, { useState } from "react";

export default function SettingsPage() {
  const [subdomain, setSubdomain] = useState("leads.theiragency");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="min-h-full bg-[#0a0a0a] text-zinc-300 p-8 font-sans">
      
      {/* Top Header */}
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] mb-10 -mx-8 -mt-8">
        <h1 className="text-xl font-semibold text-white">Whitelabel Settings</h1>
      </header>

      <div className="max-w-3xl mx-auto space-y-8">
        
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-2">Brand Your Data</h2>
          <p className="text-zinc-400 mb-8">
            Resell Prospect Supply Co to your clients under your own brand. Upload a logo and set your custom subdomain.
          </p>

          {/* Logo Upload Placeholder */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-zinc-400 mb-2">Agency Logo</label>
            <div className="border-2 border-dashed border-zinc-700 rounded-xl p-8 flex flex-col items-center justify-center hover:border-blue-500/50 transition-colors cursor-pointer bg-[#1a1a1a]">
              <span className="text-4xl mb-2">🖼️</span>
              <p className="text-white font-medium">Click to upload logo</p>
              <p className="text-xs text-zinc-500 mt-1">PNG, JPG up to 2MB</p>
            </div>
          </div>

          {/* Subdomain Input */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-zinc-400 mb-2">Custom Subdomain</label>
            <div className="flex items-center">
              <input 
                type="text" 
                value={subdomain}
                onChange={(e) => setSubdomain(e.target.value)}
                className="bg-[#1a1a1a] border border-zinc-700 border-r-0 rounded-l-lg py-3 px-4 text-white focus:outline-none focus:border-blue-500 w-full"
              />
              <div className="bg-[#222] border border-zinc-700 rounded-r-lg py-3 px-4 text-zinc-400 font-medium">
                .prospectsupplyco.com
              </div>
            </div>
            <p className="text-xs text-zinc-500 mt-2">Your clients will log in here to view their leads.</p>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4 border-t border-zinc-800">
            <button 
              onClick={handleSave}
              className={`px-8 py-3 rounded-lg font-bold transition-all shadow-lg ${
                isSaved 
                  ? "bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]" 
                  : "bg-blue-500 hover:bg-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
              }`}
            >
              {isSaved ? "Settings Saved ✓" : "Save Changes"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}