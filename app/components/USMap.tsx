"use client";

import React, { useState, useEffect } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";
import { US_MAP_DATA } from "../data/us-map";

export default function USMap({ selectedStates, setSelectedStates }: { selectedStates: string[], setSelectedStates: (states: string[]) => void }) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Only render the map after the component has mounted in the browser
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const toggleState = (stateName: string) => {
    if (selectedStates.includes(stateName)) {
      setSelectedStates(selectedStates.filter((s) => s !== stateName));
    } else {
      setSelectedStates([...selectedStates, stateName]);
    }
  };

  // Placeholder while loading in the browser
  if (!isMounted) {
    return (
      <div className="w-full h-full min-h-[400px] flex items-center justify-center bg-[#0a0a0a] rounded-xl border border-zinc-800">
        <p className="text-zinc-500 animate-pulse">Loading map...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center relative bg-[#0a0a0a] rounded-xl border border-zinc-800 overflow-hidden">
      
      {/* Map Tooltip */}
      {hoveredState && (
        <div className="absolute top-4 right-4 bg-zinc-900 border border-zinc-700 px-4 py-2 rounded-lg shadow-xl z-10 pointer-events-none">
          <p className="text-white font-bold">{hoveredState}</p>
          <p className="text-xs text-zinc-400">
            {selectedStates.includes(hoveredState) ? "Selected" : "Click to select"}
          </p>
        </div>
      )}

      <ComposableMap projection="geoAlbersUsa" className="w-full h-full max-h-[500px]">
        <Geographies geography={US_MAP_DATA as any}>
          {({ geographies }) =>
            geographies.map((geo: any) => {
              const stateName = geo.properties.name;
              const isSelected = selectedStates.includes(stateName);

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onClick={() => toggleState(stateName)}
                  onMouseEnter={() => setHoveredState(stateName)}
                  onMouseLeave={() => setHoveredState(null)}
                  style={{
                    "default": {
                      fill: isSelected ? "#3b82f6" : "#1f1f22", 
                      stroke: "#3f3f46",
                      strokeWidth: 0.5,
                      outline: "none",
                      transition: "all 250ms",
                    },
                    hover: {
                      fill: isSelected ? "#60a5fa" : "#27272a",
                      stroke: "#52525b",
                      strokeWidth: 1,
                      outline: "none",
                      cursor: "pointer",
                    },
                    pressed: {
                      fill: "#2563eb",
                      outline: "none",
                    },
                  } as any} 
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
}