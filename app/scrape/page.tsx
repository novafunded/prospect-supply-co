"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../context/AppContext";
import { Toast } from "../components/Toast";

const MOCK_CITIES = [
  "Austin, TX", "Dallas, TX", "Houston, TX", "San Antonio, TX", 
  "Phoenix, AZ", "Miami, FL", "Atlanta, GA", "Denver, CO"
];

export default function ScrapePage() {
  const router = useRouter();
  const { credits, deductCredits } = useApp();
  
  // Niche State
  const [niches, setNiches] = useState<string[]>(["Roofing Contractor"]);
  const [nicheInput, setNicheInput] = useState("");

  // Location State
  const [location, setLocation] = useState("");
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const locationRef = useRef<HTMLDivElement>(null);

  // Package & Scrape State
  const [selectedPackage, setSelectedPackage] = useState("sms");
  const [leadCount, setLeadCount] = useState(2000);
  const [isScraping, setIsScraping] = useState(false);

  // Toast State
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const packages = [
    { id: "basic", title: "Google Maps Basic", desc: "Every business the search returns, in every trade, with whatever number it publishes - or none.", price: 0.2 },
    { id: "sms", title: "SMS Validated List", desc: "Mobile numbers only, checked against carrier data. The list you can text.", price: 1.0 },
    { id: "email", title: "Email Validated List", desc: "Every lead comes with an email address we have checked is deliverable.", price: 2.0 },
    { id: "cold", title: "Cold Calling List", desc: "Mobiles with the owner's name on the record, all in your exact niche. Only named leads are delivered.", price: 4.0 },
  ];

  const totalPrice = Number((leadCount * (packages.find(p => p.id === selectedPackage)?.price || 0)).toFixed(2));

  // Handle clicking outside location dropdown to close it
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) {
        setShowLocationDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddNiche = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && nicheInput.trim() !== "") {
      e.preventDefault();
      if (!niches.includes(nicheInput.trim())) {
        setNiches([...niches, nicheInput.trim()]);
      }
      setNicheInput("");
    }
  };

  const removeNiche = (indexToRemove: number) => {
    setNiches(niches.filter((_, index) => index !== indexToRemove));
  };

  const filteredCities = MOCK_CITIES.filter(city => 
    city.toLowerCase().includes(location.toLowerCase()) && location !== ""
  );

  const handleScrape = () => {
    if (niches.length === 0) {
      setToastMessage("Please add at least one business category.");
      setToastVisible(true);
      return;
    }
    if (location.trim() === "") {
      setToastMessage("Please select a location.");
      setToastVisible(true);
      return;
    }
    if (credits < totalPrice) {
      setToastMessage("Not enough credits! Top up in the Billing page.");
      setToastVisible(true);
      return;
    }

    setIsScraping(true);
    localStorage.setItem("scraped_lead_count", leadCount.toString());
    localStorage.setItem("scraped_location", location);

    setTimeout(() => {
      deductCredits(totalPrice);
      router.push("/leads");
    }, 2000);
  };

  return (
    <div className="min-h-full bg-[#0a0a0a] text-zinc-300 p-8 font-sans relative">
      <Toast message={toastMessage} isVisible={toastVisible} onClose={() => setToastVisible(false)} />

      {/* Top Header */}
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] mb-8 -mx-8 -mt-8 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-white font-outfit">Search Leads</h1>
        <div className="ml-auto bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full flex items-center gap-2">
          <span className="text-blue-500">⚡</span>
          <span className="text-white font-medium text-sm">{credits} Credits</span>
        </div>
      </header>

      <div className="max-w-4xl mx-auto space-y-6 pb-20">
        
        {/* Step 1: Niche (Dynamic Tags) */}
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-blue-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] font-outfit">1</span>
            <h2 className="text-xl font-semibold text-white font-outfit">What leads are you looking for?</h2>
          </div>
          
          <div className="relative">
            <input 
              type="text" 
              value={nicheInput}
              onChange={(e) => setNicheInput(e.target.value)}
              onKeyDown={handleAddNiche}
              placeholder="Type a category (e.g. Plumbers) and press Enter..." 
              className="w-full bg-[#1a1a1a] border border-zinc-700 rounded-xl py-3.5 px-5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600" 
            />
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2">
            {niches.map((niche, index) => (
              <div key={index} className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                {niche} 
                <button onClick={() => removeNiche(index)} className="hover:text-white transition-colors">×</button>
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: Location (Autocomplete) */}
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-blue-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] font-outfit">2</span>
            <h2 className="text-xl font-semibold text-white font-outfit">Where do you want to find your leads?</h2>
          </div>
          
          <div className="flex gap-4 relative" ref={locationRef}>
            <div className="relative flex-1">
              <input 
                type="text" 
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setShowLocationDropdown(true);
                }}
                onFocus={() => setShowLocationDropdown(true)}
                placeholder="Search cities or regions (e.g. Austin, TX)" 
                className="w-full bg-[#1a1a1a] border border-zinc-700 rounded-xl py-3.5 px-5 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-600" 
              />
              
              {/* Autocomplete Dropdown */}
              {showLocationDropdown && location !== "" && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-zinc-700 rounded-xl shadow-2xl overflow-hidden z-20">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((city, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => { setLocation(city); setShowLocationDropdown(false); }}
                        className="px-5 py-3 hover:bg-zinc-800 cursor-pointer text-white transition-colors flex items-center gap-3"
                      >
                        <span className="text-zinc-500 text-sm">📍</span> {city}
                      </div>
                    ))
                  ) : (
                    <div className="px-5 py-3 text-zinc-500">No matching locations found</div>
                  )}
                </div>
              )}
            </div>
            <button className="bg-[#1a1a1a] border border-zinc-700 px-6 rounded-xl text-white font-medium hover:bg-zinc-800 transition-colors flex items-center gap-2">
              <span className="text-lg">🗺️</span> Map
            </button>
          </div>
        </div>

        {/* Step 3: Package Selection */}
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-blue-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] font-outfit">3</span>
            <h2 className="text-xl font-semibold text-white font-outfit">Set up your scrape</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {packages.map((pkg) => (
              <div 
                key={pkg.id} 
                onClick={() => setSelectedPackage(pkg.id)}
                className={`cursor-pointer border rounded-xl p-5 transition-all duration-200 relative overflow-hidden ${
                  selectedPackage === pkg.id 
                    ? 'border-blue-500 bg-blue-500/5 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                    : 'border-zinc-800 bg-[#1a1a1a] hover:border-zinc-600'
                }`}
              >
                {selectedPackage === pkg.id && <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>}
                <h3 className="font-semibold text-white mb-2">{pkg.title}</h3>
                <p className="text-sm text-zinc-400 mb-4 h-10 leading-relaxed">{pkg.desc}</p>
                <p className="text-white font-medium font-outfit">{pkg.price} ⚡ / lead</p>
              </div>
            ))}
          </div>
        </div>

        {/* Step 4: Quantity & Checkout */}
        <div className="bg-[#111111] border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-blue-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] font-outfit">4</span>
            <h2 className="text-xl font-semibold text-white font-outfit">Select your amount of leads</h2>
          </div>
          
          <div className="flex gap-2 mb-6">
            {[2000, 5000, 10000].map((num) => (
              <button 
                key={num}
                onClick={() => setLeadCount(num)}
                className={`px-5 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                  leadCount === num 
                    ? 'bg-zinc-800 border-zinc-600 text-white' 
                    : 'bg-transparent border-zinc-800 text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                {num === 2000 ? '2k' : num === 5000 ? '5k' : '10k'}
              </button>
            ))}
            <div className="flex-1 flex items-center bg-[#1a1a1a] border border-zinc-700 rounded-lg px-5 focus-within:border-blue-500 transition-colors">
              <input 
                type="number" 
                value={leadCount} 
                onChange={(e) => setLeadCount(Number(e.target.value))}
                className="bg-transparent text-white w-full focus:outline-none font-medium" 
              />
              <span className="text-zinc-500 text-sm font-medium">Max</span>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-6 flex justify-between items-end">
            <div>
              <p className="text-sm text-zinc-500 mb-1">Price per lead</p>
              <p className="text-white font-medium font-outfit text-lg">{packages.find(p => p.id === selectedPackage)?.price.toFixed(2)} ⚡</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-500 mb-1">Total</p>
              <p className="text-3xl font-bold text-white font-outfit tracking-tight">{totalPrice.toLocaleString()} ⚡</p>
            </div>
          </div>
          
          <button 
            onClick={handleScrape}
            disabled={isScraping}
            className={`w-full mt-8 font-bold text-lg py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 font-outfit ${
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