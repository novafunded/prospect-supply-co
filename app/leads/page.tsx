"use client";

import React, { useEffect, useState } from "react";

// Data generators for the fake leads
const cities = ["Austin", "Dallas", "Houston", "San Antonio"];
const names = ["Elite", "Pro", "Lone Star", "Texas", "Hill Country", "Premier", "Apex", "Trusted"];
const types = ["Roofing", "Contracting", "Construction", "Roofers"];
const streets = ["Main St", "Oak Ave", "Pine Ln", "Cedar Rd", "Maple Dr"];

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Read the requested amount from local storage (default to 4 if none)
    const count = Number(localStorage.getItem("scraped_lead_count")) || 4;
    
    // Generate the fake leads based on the count
    const generatedLeads = Array.from({ length: count }).map((_, i) => {
      const hasWebsite = Math.random() > 0.4; // 60% chance of having a website
      const city = cities[Math.floor(Math.random() * cities.length)];
      const name = `${names[Math.floor(Math.random() * names.length)]} ${types[Math.floor(Math.random() * types.length)]}`;
      const phone = `(${Math.floor(Math.random() * 900) + 100}) 555-${Math.floor(Math.random() * 9000) + 1000}`;
      
      return {
        id: i,
        name: name,
        phone: phone,
        website: hasWebsite ? `${name.toLowerCase().replace(/\s+/g, '')}.com` : "No Website",
        rating: (Math.random() * (5.0 - 3.5) + 3.5).toFixed(1),
        address: `${Math.floor(Math.random() * 9000) + 100} ${streets[Math.floor(Math.random() * streets.length)]}, ${city}`
      };
    });

    setLeads(generatedLeads);
    setIsLoading(false);
  }, []);

  const exportToCSV = () => {
    if (leads.length === 0) return;

    // Create CSV headers
    const headers = ["Business Name", "Phone", "Website", "Rating", "Address"];
    
    // Create CSV rows
    const csvRows = [
      headers.join(","),
      ...leads.map(lead => 
        `"${lead.name}","${lead.phone}","${lead.website}","${lead.rating}","${lead.address}"`
      )
    ];

    const csvString = csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    // Trigger download
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `prospect-supply-leads.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col w-full h-full bg-[#0a0a0a] text-zinc-300">
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a] sticky top-0 z-10">
        <h1 className="text-xl font-semibold text-white">My Leads <span className="text-zinc-500 text-sm font-normal ml-2">({leads.length} records)</span></h1>
        <button 
          onClick={exportToCSV}
          disabled={leads.length === 0}
          className="ml-auto bg-blue-500 hover:bg-blue-400 text-white px-5 py-2 rounded-lg font-medium text-sm transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] disabled:opacity-50"
        >
          Export to CSV
        </button>
      </header>

      <div className="p-8 flex-1 overflow-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-zinc-500 animate-pulse">Loading leads from database...</p>
          </div>
        ) : (
          <div className="bg-[#111111] border border-zinc-800 rounded-xl overflow-hidden shadow-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-sm text-zinc-500 bg-[#1a1a1a]">
                  <th className="p-4 font-medium">Business Name</th>
                  <th className="p-4 font-medium">Phone</th>
                  <th className="p-4 font-medium">Website</th>
                  <th className="p-4 font-medium">Rating</th>
                  <th className="p-4 font-medium hidden md:table-cell">Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="p-4 text-white font-medium">{lead.name}</td>
                    <td className="p-4">{lead.phone}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs border ${lead.website === "No Website" ? "bg-red-500/10 text-red-400 border-red-500/20" : "bg-zinc-800 text-zinc-300 border-zinc-700"}`}>
                        {lead.website}
                      </span>
                    </td>
                    <td className="p-4">{lead.rating} ⭐</td>
                    <td className="p-4 text-zinc-500 hidden md:table-cell">{lead.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}