"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../context/AppContext";

export default function ScrapePage() {
  const router = useRouter();
  const { credits, deductCredits } = useApp();
  
  const [selectedPackage, setSelectedPackage] = useState("sms");
  const [leadCount, setLeadCount] = useState(2000);
  const [isScraping, setIsScraping] = useState(false);

  const packages = [
    { id: "basic", title: "Google Maps Basic", desc: "Every business the search returns, in every trade, with whatever number it publishes - or none.", price: 0.2 },
    { id: "sms", title: "SMS Validated List", desc: "Mobile numbers only, checked against carrier data. The list you can text.", price: 1.0 },
    { id: "email", title: "Email Validated List", desc: "Every lead comes with an email address we have checked is deliverable.", price: 2.0 },
    { id: "cold", title: "Cold Calling List", desc: "Mobiles with the owner's name on the record, all in your exact niche. Only named leads are delivered.", price: 4.0 },
  ];

  const totalPrice = Number((leadCount * (packages.find(p => p.id === selectedPackage)?.price || 0)).toFixed(2));

  const handleScrape = () => {
    if (credits < totalPrice) {
      alert("Not enough credits! Please top up in the Billing page.");
      return;
    }

    setIsScraping(true);
    
    // Save the requested lead count to local storage so the Leads page knows how many to show
    localStorage.setItem("scraped_lead_count", leadCount.toString());

    // Simulate a 2-second scraping process
    setTimeout(() => {
      deductCredits(totalPrice);
      router.push("/leads");
    }, 2000);
  };

  return (
    <div className="min-h-full bg-[#0a0a0a] text-zinc-300 p-8 font-sans">
      
      {/* Top Header */}
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] mb-8 -mx-8 -mt-8">
        <h1 className="text-xl font-semibold text-white">Search Leads</h1>
        <div className="ml-auto bg-zinc-900 border border-zinc-700 px-4 py-1.5 rounded-full flex items-center gap-2 shadow-[0_0_10px_rgba(59,130,246,0.1)]">
          <span className="text-blue-500">⚡</span>
          <span className="text-white font-medium">{credits} Credits</span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Step 1: Niche */}
        <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">1</span>
            <h2 className="text-lg font-semibold text-white">What leads are you looking for?</h2>
          </div>
          <div className="relative">
            <input type="text" placeholder="Search business category (e.g. Roofing Contractor)" className="w-full bg-[#1a1a1a] border border-zinc-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div className="mt-3 inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
            Roofing Contractor <span className="cursor-pointer hover:text-white">×</span>
          </div>
        </div>

        {/* Step 2: Location */}
        <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">2</span>
            <h2 className="text-lg font-semibold text-white">Where do you want to find your leads?</h2>
          </div>
          <div className="flex gap-4">
            <input type="text" placeholder="Search locations (e.g. Austin, TX)" className="flex-1 bg-[#1a1a1a] border border-zinc-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-blue-500 transition-colors" />
            <button className="bg-[#1a1a1a] border border-zinc-700 px-6 rounded-lg text-white font-medium hover:bg-zinc-800 transition-colors">Map</button>
          </div>
        </div>

        {/* Step 3: Package Selection */}
        <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">3</span>
            <h2 className="text-lg font-semibold text-white">Set up your scrape</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {packages.map((pkg) => (
              <div 
                key={pkg.id} 
                onClick={() => setSelectedPackage(pkg.id)}
                className={`cursor-pointer border rounded-xl p-5 transition-all duration-200 ${selectedPackage === pkg.id ? 'border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'border-zinc-800 bg-[#1a1a1a] hover:border-zinc-600'}`}
              >
                <h3 className="font-semibold text-white mb-2">{pkg.title}</h3>
                <p className="text-sm text-zinc-400 mb-4 h-10">{pkg.desc}</p>
                <p className="text-white font-medium">{pkg.price} ⚡ / lead</p>
              </div>
            ))}
          </div>
        </div>

        {/* Step 4: Quantity & Checkout */}
        <div className="bg-[#111111] border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-blue-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]">4</span>
            <h2 className="text-lg font-semibold text-white">Select your amount of leads</h2>
          </div>
          <div className="flex gap-2 mb-6">
            {[2000, 5000, 10000].map((num) => (
              <button 
                key={num}
                onClick={() => setLeadCount(num)}
                className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${leadCount === num ? 'bg-zinc-800 border-zinc-600 text-white' : 'bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800'}`}
              >
                {num === 2000 ? '2k' : num === 5000 ? '5k' : '10k'}
              </button>
            ))}
            <div className="flex-1 flex items-center bg-[#1a1a1a] border border-zinc-700 rounded-lg px-4 focus-within:border-blue-500 transition-colors">
              <input 
                type="number" 
                value={leadCount} 
                onChange={(e) => setLeadCount(Number(e.target.value))}
                className="bg-transparent text-white w-full focus:outline-none" 
              />
              <span className="text-zinc-500 text-sm">Max</span>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-4 flex justify-between items-end">
            <div>
              <p className="text-sm text-zinc-500 mb-1">Price per lead</p>
              <p className="text-white font-medium">{packages.find(p => p.id === selectedPackage)?.price.toFixed(2)} ⚡</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-500 mb-1">Total</p>
              <p className="text-2xl font-bold text-white">{totalPrice.toLocaleString()} ⚡</p>
            </div>
          </div>
          
          <button 
            onClick={handleScrape}
            disabled={isScraping}
            className={`w-full mt-6 font-semibold py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              isScraping 
                ? "bg-zinc-800 text-zinc-400 cursor-not-allowed" 
                : "bg-blue-500 hover:bg-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
            }`}
          >
            {isScraping ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Scraping Google Maps...
              </>
            ) : (
              `Start Scrape — ${totalPrice.toLocaleString()} Credits →`
            )}
          </button>
        </div>
      </div>
    </div>
  );
}