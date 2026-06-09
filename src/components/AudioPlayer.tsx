import { useState, useEffect } from 'react';
import { AMBIENT_SOUNDTRACKS } from '../data';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, Disc } from 'lucide-react';

export default function AudioPlayer() {
  const [tracks] = useState(AMBIENT_SOUNDTRACKS);
  const [currIndex, setCurrIndex] = useState(0);
  const [playing, setPlaying] = useState(true); // default playing so the skyline visualizer starts active
  const [progress, setProgress] = useState(38); // percentage representation
  const [volume, setVolume] = useState(80);
  const [oscillateState, setOscillateState] = useState<number[]>(Array.from({ length: 24 }, () => 15));

  const currentTrack = tracks[currIndex];

  // Animate soundwave bar lines when track is playing
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setOscillateState((prev) => 
        prev.map(() => Math.floor(10 + Math.random() * 45))
      );
      setProgress((p) => (p >= 100 ? 0 : p + 0.1));
    }, 180);
    return () => clearInterval(timer);
  }, [playing]);

  const togglePlay = () => setPlaying((p) => !p);

  const handleNext = () => {
    setCurrIndex((prev) => (prev + 1) % tracks.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setProgress(0);
  };

  return (
    <div className="bg-[#050608]/90 backdrop-blur-2xl border border-[#C8CED6]/10 rounded-2xl p-4 md:p-5 text-[#F8F9FB] flex flex-col md:flex-row items-center justify-between gap-4 select-none hover:border-[#D8B26A]/20 transition-all duration-300 shadow-2xl">
      
      {/* 1. Track Meta */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#D8B26A]/35 flex-shrink-0">
          <img 
            src={currentTrack.coverArt} 
            alt={currentTrack.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover opacity-80 ${playing ? 'animate-spin-slow' : ''}`}
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Disc className={`w-4 h-4 text-[#D8B26A] ${playing ? 'animate-pulse' : ''}`} />
          </div>
        </div>
        <div className="min-w-0">
          <span className="text-[8px] font-mono text-[#D8B26A] tracking-wider uppercase block font-bold">NOW OPERATING</span>
          <h4 className="text-xs font-serif font-bold text-[#F8F9FB] truncate mt-0.5">{currentTrack.title}</h4>
          <p className="text-[9px] font-mono text-gray-500 truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* 2. Waveform Spectral visualizer */}
      <div className="flex-1 max-w-md w-full h-12 flex items-center justify-center gap-[2.5px] px-4">
        {oscillateState.map((h, i) => (
          <div
            key={i}
            className="w-[3px] rounded-full bg-[#D8B26A] transition-all duration-150"
            style={{ 
              height: playing ? `${h}px` : '4px',
              opacity: playing ? 0.4 + (h / 80) : 0.2,
              backgroundColor: i % 2 === 0 ? '#D8B26A' : '#3BA4FF'
            }}
          />
        ))}
      </div>

      {/* 3. Controller options */}
      <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
        
        {/* Core Controls */}
        <div className="flex items-center gap-3.5">
          <button 
            onClick={handlePrev} 
            className="p-1 rounded text-gray-500 hover:text-white transition-colors cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-9 h-9 rounded-full bg-[#D8B26A] hover:bg-[#B98942] text-black flex items-center justify-center transition-all scale-100 hover:scale-105 active:scale-95 cursor-pointer shadow-[0_4px_12px_rgba(216,178,106,0.2)]"
          >
            {playing ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black translate-x-[1px]" />}
          </button>

          <button 
            onClick={handleNext} 
            className="p-1 rounded text-gray-500 hover:text-white transition-colors cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Volume & track progress lines */}
        <div className="flex items-center gap-2 w-full md:w-32 bg-white/5 border border-[#C8CED6]/10 p-2 rounded-xl text-[9px] font-mono">
          <Volume2 className="w-3.5 h-3.5 text-gray-500" />
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full accent-[#D8B26A] h-1 bg-[#13253D]/40 rounded-lg cursor-pointer"
          />
          <span className="text-gray-500 text-[8px]">{volume}%</span>
        </div>

      </div>

    </div>
  );
}
