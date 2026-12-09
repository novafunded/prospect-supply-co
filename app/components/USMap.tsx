"use client";

import React, { useState } from "react";
// @ts-ignore
import usa from "@svg-maps/usa";

export default function USMap({ selectedStates, setSelectedStates }: { selectedStates: string[], setSelectedStates: (states: string[]) => void }) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const toggleState = (stateName: string) => {
    if (selectedStates.includes(stateName)) {
      setSelectedStates(selectedStates.filter((s) => s !== stateName));
    } else {
      setSelectedStates([...selectedStates, stateName]);
    }
  };

  return (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center relative bg-[#0a0a0a] rounded-xl border border-zinc-800 overflow-hidden p-8">
      
      {/* Map Tooltip */}
      {hoveredState && (
        <div className="absolute top-6 right-6 bg-zinc-900 border border-zinc-700 px-4 py-2 rounded-lg shadow-xl z-10 pointer-events-none">
          <p className="text-white font-bold">{hoveredState}</p>
          <p className="text-xs text-zinc-400">
            {selectedStates.includes(hoveredState) ? "Selected" : "Click to select"}
          </p>
        </div>
      )}

      {/* Real US Map SVG */}
      <svg 
        viewBox={usa.viewBox} 
        className="w-full h-full max-h-[600px] drop-shadow-2xl"
        aria-label="US Map"
      >
        {usa.locations.map((location: any) => {
          const isSelected = selectedStates.includes(location.name);
          
          return (
            <path
              key={location.id}
              d={location.path}
              onClick={() => toggleState(location.name)}
              onMouseEnter={() => setHoveredState(location.name)}
              onMouseLeave={() => setHoveredState(null)}
              className={`transition-all duration-300 cursor-pointer ${
                isSelected 
                  ? "fill-blue-500 stroke-blue-400" 
                  : "fill-[#1f1f22] stroke-[#3f3f46] hover:fill-[#2a2a2d]"
              }`}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    </div>
  );
}