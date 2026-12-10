"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../layout"; // Changed import path!
import { Toast } from "../components/Toast";
import USMap from "../components/USMap";

const NICHE_CATEGORIES = [
  "Roofing Contractor", "Plumber", "HVAC Contractor", "Electrician", 
  "General Contractor", "Landscaping", "Pest Control", "Locksmith",
  "Garage Door Repair", "Painter", "Flooring Contractor", "Pool Service",
  "Water Damage Restoration", "Fencing Contractor", "Solar Panel Installer"
];

export default function ScrapePage() {
  const router = useRouter();
  const { credits, deductCredits } = useApp();
  
  const [selectedNiches, setSelectedNiches] = useState<string[]>(["Roofing Contractor"]);
  const [nicheSearch, setNicheSearch] = useState("");
  const [showNicheDropdown, setShowNicheDropdown] = useState(false);

  const [selectedStates, setSelectedStates] = useState<string[]>([]);

  const [selectedPackage, setSelectedPackage] = useState("sms");
  const [leadCount, setLeadCount] = useState(5); 
  const [isScraping, setIsScraping] = useState(false);

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const packages = [
    { id: "basic", title: "Google Maps Basic", desc: "Every business the search returns, in every trade, with whatever number it publishes - or none.", price: 0.2 },
    { id: "sms", title: "SMS Validated List", desc: "Mobile numbers only, checked against carrier data. The list you can text.", price: 1.0 },
    { id: "email", title: "Email Validated List", desc: "Every lead comes with an email address we have checked is deliverable.", price: 2.0 },
    { id: "cold", title: "Cold Calling List", desc: "Mobiles with the owner's name on the record, all in your exact niche. Only named leads are delivered.", price: 4.0 },
  ];

  const totalPrice = Number((leadCount * (packages.find(p => p.id === selectedPackage)?.price || 0)).toFixed(2));

  const filteredNiches = NICHE_CATEGORIES.filter(niche => 
    niche.toLowerCase().includes(nicheSearch.toLowerCase()) && !selectedNiches.includes(niche)
  );

  const handleAddNiche = (niche: string) => {
    setSelectedNiches([...selectedNiches, niche]);
    setNicheSearch("");
    setShowNicheDropdown(false);
  };

  const removeNiche = (indexToRemove: number) => {
    setSelectedNiches(selectedNiches.filter((_, index) => index !== indexToRemove));
  };

  const handleScrape = async () => {
    if (selectedNiches.length === 0) {
      setToastMessage("Please select at least one business category.");
      setToastVisible(true);
      return;
    }
    if (selectedStates.length === 0) {
      setToastMessage("Please select at least one state on the map.");
      setToastVisible(true);
      return;
    }
    if (credits < totalPrice) {
      setToastMessage("Not enough credits! Top up in the Billing page.");
      setToastVisible(true);
      return;
    }

    setIsScraping(true);

    try {
      const response = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          niches: selectedNiches,
          states: selectedStates,
          leadCount: leadCount
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to scrape");
      }

      localStorage.setItem("scraped_leads", JSON.stringify(data.leads));
      localStorage.setItem("scraped_states", JSON.stringify(selectedStates));
      
      deductCredits(totalPrice);
      router.push("/leads");

    } catch (error: any) {
      setToastMessage(error.message || "Something went wrong. Google may have blocked the request.");
      setToastVisible(true);
      setIsScraping(false);
    }
  };

  return (
    <div className="h-full bg-[#0a0a0a] text-zinc-300 flex flex-col relative overflow-hidden">
      <Toast message={toastMessage} isVisible={toastVisible} onClose={() => setToastVisible(false)} />

      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] shrink-0">
        <h1 className="text-2xl font-bold text-white font-outfit">Search Leads</h1>
        <div className="ml-auto bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full flex items-center gap-2">
          <span className="text-blue-500">⚡</span>
          <span className="text-white font-medium text-sm">{credits} Credits</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        <div className="flex-1 p-6 flex flex-col min-w-[50%]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white font-outfit">Select Territory</h2>
              <p className="text-sm text-zinc-500">Click states to include them in your scrape.</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg text-sm font-medium">
              {selectedStates.length} States Selected
            </div>
          </div>
          <div className="flex-1 relative">
            <USMap selectedStates={selectedStates} setSelectedStates={setSelectedStates} />
          </div>
        </div>

        <div className="w-full lg:w-[500px] border-l border-zinc-800 bg-[#0a0a0a] overflow-y-auto flex flex-col p-6 shrink-0">
          
          <div className="mb-8 relative">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-blue-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full font-outfit">1</span>
              <h2 className="text-lg font-semibold text-white font-outfit">What leads are you looking for?</h2>
            </div>
            
            <div className="relative">
              <input 
                type="text" 
                value={nicheSearch}
                onChange={(e) => {
                  setNicheSearch(e.target.value);
                  setShowNicheDropdown(true);
                }}
                onFocus={() => setShowNicheDropdown(true)}
                placeholder="Search niches (e.g. Plumber)..." 
                className="w-full bg-[#1a1a1a] border border-zinc-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600" 
              />
              
              {showNicheDropdown && filteredNiches.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-zinc-700 rounded-xl shadow-2xl overflow-hidden z-30 max-h-60 overflow-y-auto">
                  {filteredNiches.map((niche) => (
                    <div 
                      key={niche}
                      onClick={() => handleAddNiche(niche)}
                      className="px-4 py-3 hover:bg-zinc-800 cursor-pointer text-white transition-colors flex items-center gap-2"
                    >
                      <span className="text-blue-500">+</span> {niche}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {selectedNiches.map((niche, index) => (
                <div key={index} className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 px-3 py-1.5 rounded-lg text-sm font-medium shadow-[0_0_10px_rgba(59,130,246,0.1)]">
                  {niche} 
                  <button onClick={() => removeNiche(index)} className="hover:text-white transition-colors">×</button>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-blue-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full font-outfit">2</span>
              <h2 className="text-lg font-semibold text-white font-outfit">Set up your scrape</h2>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {packages.map((pkg) => (
                <div 
                  key={pkg.id} 
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`cursor-pointer border rounded-xl p-4 transition-all duration-200 relative overflow-hidden ${
                    selectedPackage === pkg.id 
                      ? 'border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                      : 'border-zinc-800 bg-[#1a1a1a] hover:border-zinc-600'
                  }`}
                >
                  {selectedPackage === pkg.id && <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>}
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-white">{pkg.title}</h3>
                    <p className="text-white font-bold font-outfit">{pkg.price} ⚡</p>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{pkg.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto border-t border-zinc-800 pt-6 sticky bottom-0 bg-[#0a0a0a] pb-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-blue-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full font-outfit">3</span>
              <h2 className="text-lg font-semibold text-white font-outfit">Select lead volume</h2>
            </div>
            
            <div className="flex gap-2 mb-4">
              {[5, 10, 20].map((num) => (
                <button 
                  key={num}
                  onClick={() => setLeadCount(num)}
                  className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors ${
                    leadCount === num 
                      ? 'bg-zinc-800 border-zinc-600 text-white' 
                      : 'bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {num}
                </button>
              ))}
              <div className="flex-[2] flex items-center bg-[#1a1a1a] border border-zinc-700 rounded-lg px-4 focus-within:border-blue-500 transition-colors">
                <input 
                  type="number" 
                  value={leadCount} 
                  onChange={(e) => setLeadCount(Number(e.target.value))}
                  className="bg-transparent text-white w-full focus:outline-none font-medium text-sm" 
                />
                <span className="text-zinc-500 text-xs font-medium">Max</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-4">
              <div>
                <p className="text-xs text-zinc-500 mb-0.5">Price per lead</p>
                <p className="text-white font-medium font-outfit">{packages.find(p => p.id === selectedPackage)?.price.toFixed(2)} ⚡</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-zinc-500 mb-0.5">Total</p>
                <p className="text-2xl font-bold text-white font-outfit tracking-tight">{totalPrice.toLocaleString()} ⚡</p>
              </div>
            </div>
            
            <button 
              onClick={handleScrape}
              disabled={isScraping}
              className={`w-full font-bold text-lg py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 font-outfit ${
                isScraping 
                  ? "bg-zinc-800 text-zinc-400 cursor-not-allowed" 
                  : "bg-blue-500 hover:bg-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:-translate-y-0.5"
              }`}
            >
              {isScraping ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Scraping Live Data...
                </>
              ) : (
                `Checkout & Scrape →`
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}