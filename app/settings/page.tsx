"use client";

import React, { useState } from "react";
import { Toast } from "../components/Toast";

export default function SettingsPage() {
  const [email, setEmail] = useState("alex@agency.com");
  const [company, setCompany] = useState("Alex's Marketing Agency");
  const [toastVisible, setToastVisible] = useState(false);

  const handleSave = () => {
    setToastVisible(true);
  };

  return (
    <div className="min-h-full bg-[#0a0a0a] text-zinc-300 p-8 font-sans relative overflow-y-auto">
      <Toast message="Account settings saved successfully!" isVisible={toastVisible} onClose={() => setToastVisible(false)} />

      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] mb-10 -mx-8 -mt-8 shrink-0">
        <h1 className="text-2xl font-bold text-white font-outfit">Account Settings</h1>
      </header>

      <div className="max-w-3xl mx-auto space-y-8 pb-20">
        
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-white font-outfit mb-2">Profile Information</h2>
          <p className="text-zinc-400 mb-8 font-medium">Update your personal details and agency information.</p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#1a1a1a] border border-zinc-700 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-full transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-wider">Company Name</label>
              <input 
                type="text" 
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="bg-[#1a1a1a] border border-zinc-700 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-full transition-all"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-white font-outfit mb-2">Security</h2>
          <p className="text-zinc-400 mb-8 font-medium">Update your password to keep your account secure.</p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-zinc-400 mb-2 uppercase tracking-wider">New Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="bg-[#1a1a1a] border border-zinc-700 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-full transition-all"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button 
            onClick={handleSave}
            className="px-8 py-3 rounded-xl font-bold transition-all shadow-lg font-outfit text-lg bg-blue-500 hover:bg-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:-translate-y-0.5"
          >
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
}