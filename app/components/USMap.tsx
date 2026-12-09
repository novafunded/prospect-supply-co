"use client";

import React, { useState } from "react";

// This is a simplified SVG path for the US, designed to be lightweight and crash-proof
const US_STATES = [
  { id: "AL", name: "Alabama", d: "M 605 450 L 630 450 L 630 480 L 605 480 Z" },
  { id: "AK", name: "Alaska", d: "M 100 450 L 150 450 L 150 500 L 100 500 Z" },
  { id: "AZ", name: "Arizona", d: "M 200 400 L 250 400 L 250 480 L 200 480 Z" },
  { id: "AR", name: "Arkansas", d: "M 530 420 L 570 420 L 570 460 L 530 460 Z" },
  { id: "CA", name: "California", d: "M 150 350 L 200 350 L 200 450 L 150 450 Z" },
  { id: "CO", name: "Colorado", d: "M 300 350 L 360 350 L 360 400 L 300 400 Z" },
  { id: "CT", name: "Connecticut", d: "M 800 320 L 820 320 L 820 340 L 800 340 Z" },
  { id: "DE", name: "Delaware", d: "M 750 380 L 760 380 L 760 400 L 750 400 Z" },
  { id: "FL", name: "Florida", d: "M 650 500 L 700 500 L 700 550 L 650 550 Z" },
  { id: "GA", name: "Georgia", d: "M 630 450 L 670 450 L 670 490 L 630 490 Z" },
  { id: "HI", name: "Hawaii", d: "M 350 600 L 400 600 L 400 620 L 350 620 Z" },
  { id: "ID", name: "Idaho", d: "M 250 250 L 300 250 L 300 350 L 250 350 Z" },
  { id: "IL", name: "Illinois", d: "M 550 350 L 580 350 L 580 420 L 550 420 Z" },
  { id: "IN", name: "Indiana", d: "M 580 350 L 600 350 L 600 400 L 580 400 Z" },
  { id: "IA", name: "Iowa", d: "M 500 320 L 550 320 L 550 380 L 500 380 Z" },
  { id: "KS", name: "Kansas", d: "M 400 380 L 480 380 L 480 420 L 400 420 Z" },
  { id: "KY", name: "Kentucky", d: "M 580 420 L 620 420 L 620 450 L 580 450 Z" },
  { id: "LA", name: "Louisiana", d: "M 530 480 L 570 480 L 570 500 L 530 500 Z" },
  { id: "ME", name: "Maine", d: "M 820 250 L 850 250 L 850 300 L 820 300 Z" },
  { id: "MD", name: "Maryland", d: "M 750 380 L 780 380 L 780 400 L 750 400 Z" },
  { id: "MA", name: "Massachusetts", d: "M 790 320 L 820 320 L 820 340 L 790 340 Z" },
  { id: "MI", name: "Michigan", d: "M 600 250 L 650 250 L 650 350 L 600 350 Z" },
  { id: "MN", name: "Minnesota", d: "M 450 250 L 500 250 L 500 350 L 450 350 Z" },
  { id: "MS", name: "Mississippi", d: "M 570 450 L 600 450 L 600 500 L 570 500 Z" },
  { id: "MO", name: "Missouri", d: "M 450 380 L 500 380 L 500 440 L 450 440 Z" },
  { id: "MT", name: "Montana", d: "M 250 200 L 350 200 L 350 280 L 250 280 Z" },
  { id: "NE", name: "Nebraska", d: "M 380 320 L 450 320 L 450 380 L 380 380 Z" },
  { id: "NV", name: "Nevada", d: "M 180 300 L 230 300 L 230 400 L 180 400 Z" },
  { id: "NH", name: "New Hampshire", d: "M 800 260 L 820 260 L 820 300 L 800 300 Z" },
  { id: "NJ", name: "New Jersey", d: "M 760 350 L 780 350 L 780 380 L 760 380 Z" },
  { id: "NM", name: "New Mexico", d: "M 300 420 L 360 420 L 360 500 L 300 500 Z" },
  { id: "NY", name: "New York", d: "M 720 300 L 760 300 L 760 350 L 720 350 Z" },
  { id: "NC", name: "North Carolina", d: "M 670 420 L 730 420 L 730 450 L 670 450 Z" },
  { id: "ND", name: "North Dakota", d: "M 350 200 L 400 200 L 400 280 L 350 280 Z" },
  { id: "OH", name: "Ohio", d: "M 620 350 L 660 350 L 660 420 L 620 420 Z" },
  { id: "OK", name: "Oklahoma", d: "M 380 440 L 450 440 L 450 480 L 380 480 Z" },
  { id: "OR", name: "Oregon", d: "M 150 200 L 220 200 L 220 300 L 150 300 Z" },
  { id: "PA", name: "Pennsylvania", d: "M 700 320 L 740 320 L 740 380 L 700 380 Z" },
  { id: "RI", name: "Rhode Island", d: "M 810 320 L 815 320 L 815 330 L 810 330 Z" },
  { id: "SC", name: "South Carolina", d: "M 660 450 L 700 450 L 700 480 L 660 480 Z" },
  { id: "SD", name: "South Dakota", d: "M 380 280 L 450 280 L 450 320 L 380 320 Z" },
  { id: "TN", name: "Tennessee", d: "M 600 420 L 660 420 L 660 450 L 600 450 Z" },
  { id: "TX", name: "Texas", d: "M 350 480 L 450 480 L 450 550 L 350 550 Z" },
  { id: "UT", name: "Utah", d: "M 280 320 L 320 320 L 320 400 L 280 400 Z" },
  { id: "VT", name: "Vermont", d: "M 780 260 L 790 260 L 790 300 L 780 300 Z" },
  { id: "VA", name: "Virginia", d: "M 720 380 L 760 380 L 760 420 L 720 420 Z" },
  { id: "WA", name: "Washington", d: "M 150 150 L 220 150 L 220 200 L 150 200 Z" },
  { id: "WV", name: "West Virginia", d: "M 670 380 L 700 380 L 700 410 L 670 410 Z" },
  { id: "WI", name: "Wisconsin", d: "M 550 250 L 590 250 L 590 320 L 550 320 Z" },
  { id: "WY", name: "Wyoming", d: "M 300 280 L 350 280 L 350 350 L 300 350 Z" }
];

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
    <div className="w-full h-full min-h-[500px] flex items-center justify-center relative bg-[#0a0a0a] rounded-xl border border-zinc-800 overflow-hidden p-4">
      
      {/* Map Tooltip */}
      {hoveredState && (
        <div className="absolute top-4 right-4 bg-zinc-900 border border-zinc-700 px-4 py-2 rounded-lg shadow-xl z-10 pointer-events-none">
          <p className="text-white font-bold">{hoveredState}</p>
          <p className="text-xs text-zinc-400">
            {selectedStates.includes(hoveredState) ? "Selected" : "Click to select"}
          </p>
        </div>
      )}

      <svg viewBox="0 0 1000 700" className="w-full h-full drop-shadow-2xl">
        {US_STATES.map((state) => {
          const isSelected = selectedStates.includes(state.name);
          return (
            <path
              key={state.id}
              d={state.d}
              onClick={() => toggleState(state.name)}
              onMouseEnter={() => setHoveredState(state.name)}
              onMouseLeave={() => setHoveredState(null)}
              className={`transition-all duration-300 cursor-pointer ${
                isSelected 
                  ? "fill-blue-500 stroke-blue-400" 
                  : "fill-[#1f1f22] stroke-[#3f3f46] hover:fill-[#27272a]"
              }`}
              strokeWidth="1"
            />
          );
        })}
      </svg>
    </div>
  );
}