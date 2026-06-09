import { useState, useEffect } from 'react';
import { Venue, DistrictType } from '../types';
import { INITIAL_VENUES } from '../data';
import { ShieldCheck, Sparkles, Navigation, Layers, Compass, Zap, Flame } from 'lucide-react';

interface CityMapProps {
  selectedVenue: Venue | null;
  onSelectVenue: (venue: Venue) => void;
  activeMetricsFilter: string; // 'all' | 'premium' | 'capacity' | 'vibe'
}

export default function CityMap({ selectedVenue, onSelectVenue, activeMetricsFilter }: CityMapProps) {
  const [venues, setVenues] = useState<Venue[]>(INITIAL_VENUES);
  const [hoveredVenue, setHoveredVenue] = useState<Venue | null>(null);
  const [heliPosition, setHeliPosition] = useState({ x: 15, y: 35 });
  const [heatmapLayer, setHeatmapLayer] = useState<boolean>(true);
  const [pulseCount, setPulseCount] = useState<number>(0);

  // Smoothly animate simple helicopter flying coordinates
  useEffect(() => {
    const timer = setInterval(() => {
      setHeliPosition((prev) => {
        const nextX = prev.x + 0.3;
        const nextY = 32 + Math.sin(nextX / 10) * 8;
        return {
          x: nextX > 95 ? 5 : nextX,
          y: nextY,
        };
      });
      setPulseCount((c) => c + 1);
    }, 150);
    return () => clearInterval(timer);
  }, []);

  // Filter venues according to selector
  const visibleVenues = venues.filter((v) => {
    if (activeMetricsFilter === 'premium') return v.nftRequired;
    if (activeMetricsFilter === 'capacity') return v.currCapacityPercent > 80;
    if (activeMetricsFilter === 'vibe') return v.entryTokenAmount >= 20;
    return true;
  });

  return (
    <div className="relative w-full h-[460px] md:h-[500px] border border-[#C8CED6]/10 rounded-2xl bg-gradient-to-br from-[#0C1320]/75 via-[#050608]/95 to-[#0C1320]/75 backdrop-blur-md overflow-hidden select-none shadow-2xl">
      
      {/* Absolute Grid overlay with coordinate numbers (Bloomberg Terminal / OS visual) */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(19,37,61,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(19,37,61,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Spatial HUD - Compass, Location context */}
      <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2 items-center text-[10px] font-mono tracking-widest text-[#C8CED6]/40 uppercase pointer-events-none">
        <Compass className="w-3 h-3 text-[#D8B26A] animate-spin-slow" />
        <span>SYS.GRID_NYC_GRID_R2030</span>
        <span className="text-[#3BA4FF]/60">•</span>
        <span className="text-[#C8CED6]/60 animate-pulse">Telemetry Live</span>
        <span className="text-[#3BA4FF]/60">•</span>
        <span className="text-[#D8B26A]">{INITIAL_VENUES.length} HOTSPOTS ONLINE</span>
      </div>
 
      {/* Layer selector visual buttons */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-1">
        <button 
          onClick={() => setHeatmapLayer((h) => !h)} 
          className={`flex items-center gap-1 px-2.5 py-1 rounded text-[9px] font-mono uppercase tracking-wider transition-all ${heatmapLayer ? 'bg-[#3BA4FF]/10 text-[#3BA4FF] border border-[#3BA4FF]/20' : 'text-[#C8CED6]/40 hover:text-[#C8CED6]/70'}`}
        >
          <Layers className="w-2.5 h-2.5" />
          <span>Flow-Vain Layer</span>
        </button>
      </div>

      {/* SVG Canvas for Manhattan Skyline & Hudson water waves & Heli tracks */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skylineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C1320" stopOpacity="0" />
            <stop offset="70%" stopColor="#13253D" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0C1320" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="wtcGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3BA4FF" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#13253D" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#050608" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="empireGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D8B26A" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#B98942" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#050608" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="hudsFlow" cx="50%" cy="100%" r="50%">
            <stop offset="0%" stopColor="#13253D" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#050608" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Glowing Hudson River Flow at bottom of grid */}
        <rect x="0" y="380" width="100%" height="120" fill="url(#hudsFlow)" className="opacity-80" />
        <path 
          d={`M0,420 Q150,${415 + Math.sin(pulseCount * 0.1) * 3} 300,420 T600,${422 + Math.cos(pulseCount * 0.1) * 3} T900,420 T1200,420`} 
          fill="none" 
          stroke="#13253D" 
          strokeWidth="1.5"
          className="opacity-40"
        />
        <path 
          d={`M0,442 Q200,${438 + Math.cos(pulseCount * 0.08) * 4} 450,442 T900,${442 + Math.sin(pulseCount * 0.08) * 4} T1500,442`} 
          fill="none" 
          stroke="#3BA4FF" 
          strokeWidth="0.8"
          strokeDasharray="4, 12"
          className="opacity-30"
        />

        {/* 2. Abstract Vector Manhattan Skyline Silhouette */}
        {/* WTC Tower (Left Skyline) */}
        <rect x="18%" y="120" width="28" height="260" fill="url(#wtcGrad)" rx="1" />
        <line x1="20%" y1="120" x2="20%" y2="50" stroke="#3BA4FF" strokeWidth="1" strokeDasharray="2, 5" className="animate-pulse" />
        <circle cx="20%" cy="50" r="1.5" fill="#3BA4FF" className="animate-ping" />

        {/* Empire State Building (Center Skyline) */}
        <rect x="45%" y="90" width="34" height="290" fill="url(#empireGrad)" rx="2" />
        <rect x="46.5%" y="50" width="8" height="40" fill="#B98942" opacity="0.6" />
        <line x1="47%" y1="50" x2="47%" y2="10" stroke="#D8B26A" strokeWidth="1" />
        <circle cx="47%" cy="10" r="2" fill="#D8B26A" />

        {/* Chrysler Building Art-Deco Spire (Center-right skyline) */}
        <path d="M 64% 380 L 64% 190 Q 64.9% 140 65.5% 85 Q 66.1% 140 67% 190 Z" fill="url(#wtcGrad)" opacity="0.4" />
        <line x1="65.5%" y1="85" x2="65.5%" y2="35" stroke="#3BA4FF" strokeWidth="0.8" />
        <circle cx="65.5%" cy="35" r="1.5" fill="#3BA4FF" className="animate-pulse" />

        {/* Secondary blocks (Fill density) */}
        <rect x="5%" y="220" width="40" height="160" fill="#0C1320" opacity="0.75" />
        <rect x="10%" y="180" width="35" height="200" fill="#13253D" opacity="0.4" />
        <rect x="25%" y="160" width="55" height="220" fill="#0C1320" opacity="0.8" />
        <rect x="38%" y="140" width="45" height="240" fill="#13253D" opacity="0.5" />
        <rect x="54%" y="150" width="60" height="230" fill="#0C1320" opacity="0.75" />
        <rect x="74%" y="200" width="50" height="180" fill="#13253D" opacity="0.4" />
        <rect x="85%" y="170" width="55" height="210" fill="#0C1320" opacity="0.85" />

        {/* Animated flow lines connects (Visualizing the data streams / arteries) */}
        {heatmapLayer && (
          <>
            {/* Lower Manhattan cluster to Brooklyn flow */}
            <path d="M 18% 300 Q 35% 260 55% 290 T 85% 330" fill="none" stroke="#D8B26A" strokeWidth="1" strokeDasharray="3, 15" opacity="0.55" className="animate-marquee" />
            {/* Broadway avenue diagonal flow */}
            <path d="M 47% 120 L 35% 250 L 28% 350 L 38% 382" fill="none" stroke="#3BA4FF" strokeWidth="1.2" opacity="0.4" />
            <path d="M 47% 120 L 35% 250 L 28% 350 L 38% 382" fill="none" stroke="#3BA4FF" strokeWidth="2.5" strokeDasharray="40, 250" opacity="0.7" />
          </>
        )}

        {/* 3. High Altitude Web3 Helicopter Air Taxi (Active luxury traffic) */}
        <polyline 
          points="10,320 50,280 120,310 350,240 650,270 950,230" 
          fill="none" 
          stroke="#13253D" 
          strokeWidth="0.5" 
          strokeDasharray="2, 8" 
          opacity="0.3" 
        />
      </svg>

      {/* Dynamic Floating Helicopter Indicator (glowing cursor asset) */}
      <div 
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 opacity-80 pointer-events-none transition-all duration-150 ease-out"
        style={{ left: `${heliPosition.x}%`, top: `${heliPosition.y}%` }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9B42]"></span>
        </span>
        <span className="text-[7px] font-mono bg-black/60 px-1 py-0.5 rounded text-amber-300 border border-amber-500/20">NYAD_TAXI_07</span>
      </div>

      {/* Glowing Neon Ground Streetlights */}
      <div className="absolute bottom-[80px] left-0 right-0 h-10 bg-gradient-to-t from-[#3BA4FF]/10 to-transparent opacity-85 blur-sm pointer-events-none" />

      {/* Interactive Venue Nodes placement */}
      {visibleVenues.map((v) => {
        const isSelected = selectedVenue?.id === v.id;
        const isHovered = hoveredVenue?.id === v.id;
        
        return (
          <div
            key={v.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{ left: `${v.coords.x}%`, top: `${v.coords.y}%` }}
            onClick={() => onSelectVenue(v)}
            onMouseEnter={() => setHoveredVenue(v)}
            onMouseLeave={() => setHoveredVenue(null)}
          >
            {/* Outer heat animation layer if Layer is toggled */}
            {heatmapLayer && (
              <div 
                className="absolute -inset-4 rounded-full animate-ping opacity-25"
                style={{ 
                  backgroundColor: v.glowingColor,
                  animationDuration: `${2.5 + v.currCapacityPercent / 30}s`
                }}
              />
            )}

            {/* Glowing Pulsing Portal ring */}
            <div 
              className={`relative flex items-center justify-center p-1 rounded-full transition-all duration-300 ${isSelected ? 'scale-125 border bg-black/80' : 'group-hover:scale-110'}`}
              style={{ 
                borderColor: isSelected ? v.glowingColor : 'transparent',
                boxShadow: isSelected ? `0 0 16px ${v.glowingColor}` : 'none'
              }}
            >
              {/* Central Core Sphere */}
              <div 
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-mono text-black font-extrabold ${v.nftRequired ? 'animate-pulse' : ''}`}
                style={{ backgroundColor: v.glowingColor }}
              >
                {v.nftRequired ? '◇' : '•'}
              </div>

              {/* District & Capacity Sub-tags */}
              {!isSelected && (
                <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-[#050608]/90 border border-[#13253D] px-2 py-0.5 rounded text-[8px] font-mono text-[#F8F9FB] whitespace-nowrap opacity-60 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 backdrop-blur-sm">
                  <span className="text-[#D8B26A] font-serif font-bold">{v.capacity - v.peopleOut < 100 ? '▲' : ''}</span>
                  {v.name.split(' ')[0]}
                  <span className="text-[7px]" style={{ color: v.glowingColor }}>{v.currCapacityPercent}%</span>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Selected Venue Hologram Panel in bottom right (Direct view) */}
      {selectedVenue && (
        <div className="absolute right-4 bottom-4 z-20 w-72 bg-[#050608]/90 backdrop-blur-xl border border-[#C8CED6]/15 rounded-2xl p-5 text-[#F8F9FB] animate-fade-in shadow-2xl">
          <div className="flex justify-between items-start gap-2 border-b border-[#C8CED6]/10 pb-3 mb-3">
            <div>
              <span className="text-[8px] font-mono uppercase tracking-widest text-[#D8B26A]" style={{ textShadow: '0 0 8px rgba(216,178,106,0.3)' }}>{selectedVenue.type}</span>
              <h4 className="text-sm font-serif font-medium tracking-tight text-[#F8F9FB]">{selectedVenue.name}</h4>
              <p className="text-[10px] text-[#C8CED6]/60 flex items-center gap-1 mt-0.5">
                <Navigation className="w-2.5 h-2.5 text-[#3BA4FF]" /> {selectedVenue.district} MANHATTAN
              </p>
            </div>
            {selectedVenue.nftRequired && (
              <span className="flex items-center gap-1 text-[8px] font-mono bg-[#D8B26A]/10 border border-[#D8B26A]/40 text-[#D8B26A] px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-2.5 h-2.5" />
                <span>NFT REQ</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 mb-3.5 text-[10px] font-mono">
            <div className="border border-[#C8CED6]/10 rounded-xl p-2.5 bg-[#D8B26A]/5">
              <span className="text-[#C8CED6]/40 block text-[8px] uppercase">Telemetry</span>
              <span className="text-white flex items-center gap-1 mt-0.5 font-bold">
                <Flame className="w-3 h-3 text-[#FF9B42]" /> 
                <span className="tracking-tighter">{selectedVenue.peopleOut} / {selectedVenue.capacity}</span>
              </span>
            </div>
            <div className="border border-[#C8CED6]/10 rounded-xl p-2.5 bg-white/5">
              <span className="text-[#C8CED6]/40 block text-[8px] uppercase">Vibe Code</span>
              <span className="text-[#3BA4FF] truncate font-sans block mt-0.5 font-medium">{selectedVenue.vibe}</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono pt-1.5 border-t border-[#C8CED6]/10">
            <div className="flex items-center gap-1 text-[#C8CED6]/60">
              <span>Token Gate:</span>
              <span className="text-emerald-400 font-bold">{selectedVenue.entryTokenAmount} $NYAD</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#D8B26A]" />
              <span className="text-amber-300 font-bold">{selectedVenue.currCapacityPercent}% FULL</span>
            </div>
          </div>
        </div>
      )}

      {/* Hover tooltip when user slides cursor over any coordinates */}
      {hoveredVenue && !selectedVenue && (
        <div 
          className="absolute z-30 pointer-events-none bg-black/90 border border-[#13253D] rounded p-2.5 text-[#F8F9FB] font-mono max-w-xs text-[10px] shadow-lg animate-fade-in"
          style={{ 
            left: `${hoveredVenue.coords.x}%`, 
            top: `${hoveredVenue.coords.y - 12}%`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="font-bold flex items-center justify-between gap-4">
            <span>{hoveredVenue.name}</span>
            <span style={{ color: hoveredVenue.glowingColor }}>{hoveredVenue.musicGenre}</span>
          </div>
          <div className="text-gray-400 mt-1">{hoveredVenue.vibe}</div>
          <div className="flex justify-between mt-1.5 border-t border-[#13253D]/60 pt-1 text-[8px]">
            <span>FLOW: {hoveredVenue.peopleOut} GUESTS</span>
            <span style={{ color: hoveredVenue.glowingColor }}>{hoveredVenue.currCapacityPercent}% ACTIVE</span>
          </div>
        </div>
      )}

      {/* Aesthetic grid coordinates labels at margin (Wall Street dashboard / Bloomberg look) */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col items-end text-[7px] font-mono text-[#C8CED6]/20 pointer-events-none space-y-3">
        <span>R-GRID: 104.92</span>
        <span>LAT: 40.7128° N</span>
        <span>LON: 74.0060° W</span>
        <span>HELI_ALT: 450FT</span>
        <span>WAVE_VEL: 2.1KTS</span>
      </div>
    </div>
  );
}
