import { useState, useEffect } from 'react';
import { ActivitySignal, DistrictType } from '../types';
import { INITIAL_SIGNALS } from '../data';
import { Radio, Plane, ShieldCheck, Flame, Cpu, ArrowUpRight } from 'lucide-react';

export default function ActivityFeed() {
  const [signals, setSignals] = useState<ActivitySignal[]>(INITIAL_SIGNALS);

  // Buffer lists for realistic incoming logs
  const MOCK_MESSAGES = [
    { type: 'mint' as const, message: 'VIP Passport 0x2A...811C minted pass for ZERO Glasshouse', district: 'Midtown' as DistrictType },
    { type: 'heli' as const, message: 'NYAD Air Taxi-03 dispatched from Upper East Side Penthouse', district: 'Upper East Side' as DistrictType },
    { type: 'entry' as const, message: 'Kolsch starts live transition at PRYSM Meatpacking Dome', district: 'Meatpacking' as DistrictType },
    { type: 'vibe_shift' as const, message: 'Brooklyn Warehouse queue length exceeds 400 guests', district: 'Brooklyn' as DistrictType },
    { type: 'alert' as const, message: 'Decentralized sound network at ZERO active: 110dB calibrated', district: 'Midtown' as DistrictType },
    { type: 'mint' as const, message: 'On-chain table bid finalized: 2.1 ETH matched for Chelsea VIP loft', district: 'Chelsea' as DistrictType },
    { type: 'heli' as const, message: 'Heli landing clear: Hudson penthouse pad verified at 450ft', district: 'Chelsea' as DistrictType }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const idx = Math.floor(Math.random() * MOCK_MESSAGES.length);
      const chosen = MOCK_MESSAGES[idx];
      const newSignal: ActivitySignal = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: chosen.type,
        message: chosen.message,
        district: chosen.district,
        hash: chosen.type === 'mint' ? `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}` : undefined
      };

      setSignals((prev) => [newSignal, ...prev.slice(0, 5)]); // limit size to keep aesthetics premium
    }, 10000); // add one every 10 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#0C1320]/70 to-[#050608]/95 border border-[#C8CED6]/10 rounded-2xl p-4 text-[#F8F9FB] flex flex-col justify-between h-full hover:border-[#D8B26A]/20 transition-all duration-300 shadow-xl">
      
      {/* Title */}
      <div className="flex items-center justify-between border-b border-[#C8CED6]/10 pb-2.5 mb-3.5 select-none">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-[#FF9B42] animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest text-[#C8CED6]/90 font-bold uppercase">LIVE MANHATTAN FLOW LOG</span>
        </div>
        <span className="text-[8px] font-mono text-gray-500 uppercase">TELEMETRY_BUF_4</span>
      </div>

      {/* Activities flow rows */}
      <div className="space-y-2.5 flex-1 min-h-[220px]">
        {signals.map((s) => {
          
          return (
            <div 
              key={s.id} 
              className="group bg-white/5 hover:bg-white/10 border border-[#C8CED6]/10 hover:border-[#D8B26A]/20 transition-all duration-300 p-2.5 rounded-xl flex items-start gap-3 relative overflow-hidden"
            >
              {/* Type colored icon indicator */}
              <div className="mt-0.5">
                {s.type === 'mint' && (
                  <div className="p-1.5 rounded-lg bg-[#D8B26A]/10 border border-[#D8B26A]/30 text-[#D8B26A]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                )}
                {s.type === 'heli' && (
                  <div className="p-1.5 rounded-lg bg-[#3BA4FF]/10 border border-[#3BA4FF]/30 text-[#3BA4FF]">
                    <Plane className="w-3.5 h-3.5" />
                  </div>
                )}
                {s.type === 'vibe_shift' && (
                  <div className="p-1.5 rounded-lg bg-[#FF9B42]/10 border border-[#FF9B42]/30 text-[#FF9B42]">
                    <Flame className="w-3.5 h-3.5" />
                  </div>
                )}
                {s.type === 'entry' && (
                  <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                )}
                {s.type === 'alert' && (
                  <div className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                    <Radio className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>

              {/* Signals Core description text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 select-none">
                  <span className="text-[8.5px] font-mono text-gray-500 uppercase tracking-tight flex items-center gap-1">
                    {s.district && `${s.district}`} 
                    <span className="text-gray-700 font-bold">•</span> 
                    {s.timestamp}
                  </span>
                  
                  {s.hash && (
                    <span className="text-[8.5px] font-mono hover:text-[#D8B26A] text-gray-600 transition-colors flex items-center gap-0.5">
                      {s.hash.substring(0, 10)}
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-200 mt-1 leading-snug font-sans font-light">
                  {s.message}
                </p>
              </div>

            </div>
          );
        })}
      </div>

      {/* Bottom context specs */}
      <div className="mt-4 text-[7px] font-mono text-gray-600 select-none flex justify-between uppercase border-t border-[#13253D]/25 pt-2">
        <span>RELAY_ACTIVE: SATELLITE_4</span>
        <span>LATENCY: 14MS</span>
      </div>
    </div>
  );
}
