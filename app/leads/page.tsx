"use client";

import React from "react";

export default function LeadsPage() {
  // This is fake data for now. Later, this will come from Supabase/Apify.
  const dummyLeads = [
    { name: "Austin Roofing Pros", phone: "(512) 555-0198", website: "No Website", rating: 4.8 },
    { name: "Lone Star Roofing", phone: "(512) 555-0244", website: "austinroofing.com", rating: 4.2 },
    { name: "Hill Country Contractors", phone: "(512) 555-0311", website: "No Website", rating: 5.0 },
    { name: "Texas Elite Roofing", phone: "(512) 555-0455", website: "texaselite.com", rating: 3.9 },
  ];

  return (
    <div className="flex flex-col w-full h-full bg-[#0a0a0a] text-zinc-300">
      <header className="h-16 flex items-center px-8 border-b border-zinc-800 bg-[#0a0a0a]">
        <h1 className="text-xl font-semibold text-white">Scraped Leads</h1>
        <button className="ml-auto bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors">
          Export to CSV
        </button>
      </header>

      <div className="p-8">
        <div className="bg-[#111111] border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-sm text-zinc-500 bg-[#1a1a1a]">
                <th className="p-4 font-medium">Business Name</th>
                <th className="p-4 font-medium">Phone</th>
                <th className="p-4 font-medium">Website</th>
                <th className="p-4 font-medium">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {dummyLeads.map((lead, index) => (
                <tr key={index} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="p-4 text-white font-medium">{lead.name}</td>
                  <td className="p-4">{lead.phone}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${lead.website === "No Website" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "text-zinc-400"}`}>
                      {lead.website}
                    </span>
                  </td>
                  <td className="p-4">{lead.rating} ⭐</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}