"use client";

import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function BillingPage() {
  const { credits, addCredits } = useApp() as any; // Using any temporarily if addCredits isn't strictly typed yet
  const [sliderValue, setSliderValue] = useState(1); 
  const [isPurchasing, setIsPurchasing] = useState(false);

  const tiers = [
    { credits: 500, price: 19, rate: 0.038 },
    { credits: 2000, price: 49, rate: 0.0245, popular: true },
    { credits: 10000, price: 199, rate: 0.0199 },
    { credits: 30000, price: 499, rate: 0.0166 },
    { credits: 50000, price: 799, rate: 0.0159 },
  ];

  const currentTier = tiers[sliderValue];

  const handlePurchase = () => {
    setIsPurchasing(true);
    // Simulate Stripe checkout delay
    setTimeout(() => {
      if (addCredits) {
        addCredits(currentTier.credits);
      } else {
        // Fallback if context wasn't updated perfectly
        const current = Number(localStorage.getItem("prospect_credits")) || 0;
        localStorage.setItem("prospect_credits", (current + currentTier.credits).toString());
        window.location.reload(); // Force refresh to pick up new credits
      }
      setIsPurchasing(false);
      alert(`Successfully added ${currentTier.credits} credits!`);
    }, 1500);
  };

  return (
    <div className="min-h-full bg-[#0a0a0a] text-zinc-300 p-8 font-sans">
      
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Choose your Supply!</h1>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl overflow-hidden flex flex-col md:flex-row">
          
          <div className="p-8 md:p-10 flex-1">
            <div className="flex items-end gap-3 mb-2">
              <span className="text-6xl font-bold text-white tracking-tighter">${currentTier.price}</span>
              <span className="text-zinc-400 font-medium mb-2">/30 days</span>
              {currentTier.popular && (
                <span className="bg-blue-500/10 text-blue-400 text-xs font-bold px-2 py-1 rounded mb-3 ml-2 border border-blue-500/20">
                  Save $20 vs one time
                </span>
              )}
            </div>
            
            <p className="text-zinc-400 mb-10 font-medium">
              {currentTier.credits.toLocaleString()} credits every 30 days · ${currentTier.rate.toFixed(4)} per credit
            </p>

            <div className="mb-6 relative">
              <input 
                type="range" 
                min="0" 
                max="4" 
                value={sliderValue} 
                onChange={(e) => setSliderValue(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-zinc-500 mt-4 px-1 font-medium">
                <span>500</span>
                <span>2k</span>
                <span>10k</span>
                <span>30k</span>
                <span>50k</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 pt-8 border-t border-zinc-800/50">
              <div className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">●</span>
                <p className="text-sm text-zinc-400 leading-tight">Credits last 30 days from each payment</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">●</span>
                <p className="text-sm text-zinc-400 leading-tight">Add 500 to 50,000 credits any time at the plan's rate</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-500 mt-0.5">●</span>
                <p className="text-sm text-zinc-400 leading-tight">Cancel any time and switch size right away</p>
              </div>
            </div>
          </div>

          <div className="bg-[#161616] border-l border-zinc-800 p-8 md:p-10 md:w-[380px] flex flex-col justify-center">
            <div className="flex bg-[#0a0a0a] p-1 rounded-lg mb-8 border border-zinc-800">
              <button className="flex-1 py-2 text-sm font-medium text-white bg-zinc-800 rounded shadow-sm">Monthly</button>
              <button className="flex-1 py-2 text-sm font-medium text-zinc-500 hover:text-white transition-colors">One time</button>
            </div>

            <p className="text-sm text-zinc-500 text-center mb-6 leading-relaxed">
              Each payment brings credits that last 30 days. <span className="text-zinc-300 font-medium">Anything unspent expires</span> - buy one time instead if your volume comes in bursts.
            </p>

            <button 
              onClick={handlePurchase}
              disabled={isPurchasing}
              className={`w-full font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                isPurchasing 
                  ? "bg-zinc-800 text-zinc-400"
                  : "bg-blue-500 hover:bg-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
              }`}
            >
              {isPurchasing ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                "Get My Credits →"
              )}
            </button>
            
            <div className="text-center mt-4">
              <a href="#" className="text-sm text-zinc-400 hover:text-white underline decoration-zinc-600 underline-offset-4">
                ⚡ What can I buy with {currentTier.credits.toLocaleString()} credits?
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-8 md:p-10">
          <p className="text-sm font-medium text-zinc-500 mb-1">Enterprise / Agencies</p>
          <h2 className="text-4xl font-bold text-white mb-4">Custom</h2>
          <p className="text-zinc-400 mb-8 font-medium">For large organisations and agencies that need more than the 5 volumes sold here.</p>
          
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-3 text-sm text-zinc-300">
              <span className="text-blue-500">●</span> Volume past 50,000 credits every 30 days
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-300">
              <span className="text-blue-500">●</span> Billing and invoicing on your own terms
            </li>
            <li className="flex items-center gap-3 text-sm text-zinc-300">
              <span className="text-blue-500">●</span> Routing and data requirements of your own
            </li>
          </ul>

          <button className="w-full bg-[#1a1a1a] border border-zinc-700 hover:bg-zinc-800 text-white font-semibold py-4 rounded-xl transition-colors">
            Contact sales
          </button>
        </div>

      </div>
    </div>
  );
}