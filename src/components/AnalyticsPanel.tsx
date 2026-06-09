import { useState, useEffect } from 'react';
import { Activity, Zap, TrendingUp, BarChart2, DollarSign, Cloud, Ship, HelpCircle } from 'lucide-react';

export default function AnalyticsPanel() {
  const [gasPrice, setGasPrice] = useState(18.4);
  const [ethPrice, setEthPrice] = useState(3428.74);
  const [peopleCount, setPeopleCount] = useState(10241);
  const [waveSeed, setWaveSeed] = useState<number[]>(Array.from({ length: 15 }, () => Math.random() * 50));

  // Gently randomize values over time to simulate a real live telemetry feed
  useEffect(() => {
    const timer = setInterval(() => {
      setGasPrice((prev) => Math.max(14.2, Math.min(24.5, parseFloat((prev + (Math.random() - 0.5) * 0.8).toFixed(1)))));
      setEthPrice((prev) => parseFloat((prev + (Math.random() - 0.5) * 1.5).toFixed(2)));
      setPeopleCount((prev) => Math.max(9800, Math.min(10800, prev + Math.floor((Math.random() - 0.48) * 14))));
      setWaveSeed((prev) => prev.map((val) => Math.max(10, Math.min(80, val + (Math.random() - 0.5) * 12))));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#0C1320]/75 to-[#050608]/95 border border-[#C8CED6]/10 rounded-2xl p-4 text-[#F8F9FB] flex flex-col justify-between h-full hover:border-[#D8B26A]/20 transition-all duration-300 shadow-xl">
      
      {/* Title block */}
      <div className="flex items-center justify-between border-b border-[#C8CED6]/10 pb-2.5 mb-3.5">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#3BA4FF] animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-[#C8CED6]/90 font-bold uppercase">METROPOLIS TELEMETRY LIVE</span>
        </div>
        <div className="bg-[#3BA4FF]/10 text-[#3BA4FF] text-[8px] font-mono px-1.5 py-0.5 rounded-full border border-[#3BA4FF]/20 flex items-center gap-1">
          <span className="h-1 w-1 bg-[#3BA4FF] rounded-full animate-ping" />
          <span>PORT: 3000 LINKED</span>
        </div>
      </div>

      {/* Numerical Indicators Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 select-none">
        
        {/* $ETH Ticker */}
        <div className="bg-white/5 border border-[#C8CED6]/10 p-2.5 rounded-xl hover:border-[#D8B26A]/20 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#C8CED6]/40 text-[8px] font-mono uppercase tracking-wider">
            <span>Wall Street Eth</span>
            <DollarSign className="w-2.5 h-2.5 text-emerald-400" />
          </div>
          <div className="mt-1.5">
            <span className="text-sm font-sans font-bold tracking-tight text-[#F8F9FB]">${ethPrice.toLocaleString([], { minimumFractionDigits: 2 })}</span>
            <span className="text-[8px] font-mono text-emerald-400 block mt-0.5">+2.35% (24H)</span>
          </div>
        </div>

        {/* Total Active Crowd */}
        <div className="bg-white/5 border border-[#C8CED6]/10 p-2.5 rounded-xl hover:border-[#D8B26A]/20 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#C8CED6]/40 text-[8px] font-mono uppercase tracking-wider">
            <span>Decentralized Flow</span>
            <TrendingUp className="w-2.5 h-2.5 text-[#3BA4FF]" />
          </div>
          <div className="mt-1.5">
            <span className="text-sm font-sans font-bold tracking-tight text-[#F8F9FB]">{peopleCount.toLocaleString()}</span>
            <span className="text-[8px] font-mono text-[#3BA4FF] block mt-0.5">ACTIVE GUESTS</span>
          </div>
        </div>

        {/* Gas Fee index */}
        <div className="bg-white/5 border border-[#C8CED6]/10 p-2.5 rounded-xl hover:border-[#D8B26A]/20 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#C8CED6]/40 text-[8px] font-mono uppercase tracking-wider">
            <span>Gas Price Index</span>
            <Zap className="w-2.5 h-2.5 text-[#D8B26A]" />
          </div>
          <div className="mt-1.5">
            <span className="text-sm font-sans font-bold tracking-tight text-[#D8B26A]">{gasPrice} GWEI</span>
            <span className="text-[8px] font-mono text-amber-200 block mt-0.5">MINT_SPEED: OPTIMAL</span>
          </div>
        </div>

        {/* Subway / Environmental telemetrics */}
        <div className="bg-white/5 border border-[#C8CED6]/10 p-2.5 rounded-xl hover:border-[#D8B26A]/20 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between text-[#C8CED6]/40 text-[8px] font-mono uppercase tracking-wider">
            <span>Airspace/Transit</span>
            <Cloud className="w-2.5 h-2.5 text-sky-300" />
          </div>
          <div className="mt-1.5">
            <span className="text-xs font-sans font-bold tracking-tight text-white uppercase">CLEARING_SEC_4</span>
            <span className="text-[8px] font-mono text-[#3BA4FF] block mt-0.5">SUBWAY: HIGH SPEED</span>
          </div>
        </div>

      </div>

      {/* Mid Graph component with raw custom SVG curves (Visual Vibe) */}
      <div className="relative w-full h-[120px] bg-white/5 backdrop-blur-2xl rounded-2xl border border-[#C8CED6]/10 p-4 mb-4 overflow-hidden flex flex-col justify-between select-none shadow-xl">
        <div className="flex justify-between items-center text-[8px] font-mono uppercase tracking-widest text-[#C8CED6]/40">
          <span>Decentralized Champagne & Vibe Amplitude</span>
          <span>11:42 PM TIMESTAMP</span>
        </div>

        {/* Curve visualization drawn by interactive nodes */}
        <div className="absolute inset-x-0 bottom-1 h-20">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D8B26A" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D8B26A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="chartGradBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3BA4FF" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3BA4FF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Background grids */}
            <line x1="0" y1="20" x2="100%" y2="20" stroke="#13253D" strokeWidth="0.5" strokeDasharray="5, 10" />
            <line x1="0" y1="50" x2="100%" y2="50" stroke="#13253D" strokeWidth="0.5" strokeDasharray="5, 10" />

            {/* Area Path Gold */}
            <path
              d={`M 0,80 
                  L 0,${waveSeed[0]} 
                  C 50,${waveSeed[1]} 100,${waveSeed[2]} 150,${waveSeed[3]} 
                  C 200,${waveSeed[4]} 250,${waveSeed[5]} 300,${waveSeed[6]} 
                  C 350,${waveSeed[7]} 400,${waveSeed[8]} 450,${waveSeed[9]}
                  C 500,${waveSeed[10]} 550,${waveSeed[11]} 600,${waveSeed[12]}
                  C 650,${waveSeed[13]} 700,${waveSeed[14]} 800,40
                  L 800,80 Z`}
              fill="url(#chartGrad)"
              className="transition-all duration-1000 ease-in-out"
            />

            {/* Area Path Blue */}
            <path
              d={`M 0,80 
                  L 0,${waveSeed[14] - 10} 
                  C 60,${waveSeed[12] + 5} 120,${waveSeed[10]} 180,${waveSeed[8]} 
                  C 240,${waveSeed[6] - 5} 300,${waveSeed[4]} 360,${waveSeed[2]} 
                  C 420,${waveSeed[1] + 10} 480,${waveSeed[3]} 540,${waveSeed[5]}
                  C 600,${waveSeed[7]} 660,${waveSeed[9]} 720,${waveSeed[11]}
                  L 800,80 Z`}
              fill="url(#chartGradBlue)"
              className="transition-all duration-1000 ease-in-out font-light"
            />

            {/* Foreground strokes */}
            <path
              d={`M 0,${waveSeed[0]} 
                  C 50,${waveSeed[1]} 100,${waveSeed[2]} 150,${waveSeed[3]} 
                  C 200,${waveSeed[4]} 250,${waveSeed[5]} 300,${waveSeed[6]} 
                  C 350,${waveSeed[7]} 400,${waveSeed[8]} 450,${waveSeed[9]}
                  C 500,${waveSeed[10]} 550,${waveSeed[11]} 600,${waveSeed[12]}
                  C 650,${waveSeed[13]} 700,${waveSeed[14]} 800,40`}
              fill="none"
              stroke="#D8B26A"
              strokeWidth="2"
              className="transition-all duration-1000 ease-in-out"
            />
          </svg>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-[7.5px] font-mono text-[#C8CED6]/60 z-10 select-none">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[#D8B26A] rounded-full" />
            <span>Champagne Consumption (Decibels)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[#3BA4FF] rounded-full" />
            <span>VIP Water Taxi Capacity Outward</span>
          </div>
        </div>
      </div>

      {/* Lower Status/Mood indicators (GQ Luxury Editorial aesthetic) */}
      <div className="grid grid-cols-3 gap-2 text-[9px] font-mono text-[#C8CED6]/50">
        <div className="bg-[#13253D]/20 border border-[#13253D]/40 p-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap">
          <Ship className="w-3.5 h-3.5 text-[#3BA4FF]" />
          <div>
            <span className="block text-[#3BA4FF] text-[8px] font-bold">HUD_WATER</span>
            <span>Calm Flow (3.4kts)</span>
          </div>
        </div>
        <div className="bg-[#13253D]/20 border border-[#13253D]/40 p-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap">
          <TrendingUp className="w-3.5 h-3.5 text-[#D8B26A]" />
          <div>
            <span className="block text-[#D8B26A] text-[8px] font-bold">ATMOSPHERE</span>
            <span>Elevated (94%)</span>
          </div>
        </div>
        <div className="bg-[#13253D]/20 border border-[#13253D]/40 p-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap">
          <BarChart2 className="w-3.5 h-3.5 text-white" />
          <div>
            <span className="block text-white text-[8px] font-bold">SENSORS</span>
            <span>ALL NODES ON</span>
          </div>
        </div>
      </div>
    </div>
  );
}
