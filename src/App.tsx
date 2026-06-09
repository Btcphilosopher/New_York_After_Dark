import { useState, useEffect } from 'react';
import { Venue, ClubEvent, UserWallet } from './types';
import { INITIAL_VENUES, INITIAL_EVENTS } from './data';
import CityMap from './components/CityMap';
import AICurator from './components/AICurator';
import AnalyticsPanel from './components/AnalyticsPanel';
import WalletConnect from './components/WalletConnect';
import EventGrid from './components/EventGrid';
import ActivityFeed from './components/ActivityFeed';
import AudioPlayer from './components/AudioPlayer';
import { Sparkles, Cpu, Clock, Layers, Activity, ShieldCheck, HelpCircle } from 'lucide-react';

export default function App() {
  const [venues, setVenues] = useState<Venue[]>(INITIAL_VENUES);
  const [events, setEvents] = useState<ClubEvent[]>(INITIAL_EVENTS);
  
  // Initialize with excellent loaded metrics immediately
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(INITIAL_VENUES[0]);
  const [wallet, setWallet] = useState<UserWallet>({
    address: '0x7A36b9c9fA5a...e91ff3C',
    ethBalance: 1.485,
    nyadCredits: 240,
    nftTier: 'Founders Tier 3',
    avatarSeed: 'nyad_04',
    connected: true // Starts connected as a premium default, but toggleable
  });
  const [mintedEvents, setMintedEvents] = useState<string[]>(['evt_tale_of_us']);
  const [activeMetricsFilter, setActiveMetricsFilter] = useState<string>('all');
  const [currentTime, setCurrentTime] = useState<string>('');
  const [rightPanelTab, setRightPanelTab] = useState<'curator' | 'profile'>('curator');

  // Real-time clock representing NYC 2030 Time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // project forward to 2030 for immersive Web3 nightlife feeling
      const year = 2030;
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      
      setCurrentTime(`${hours}:${minutes}:${seconds} NYC [${year}-06-09]`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Web3 state handlers
  const handleConnectWallet = () => {
    if (wallet.connected) {
      setWallet((prev) => ({ ...prev, connected: false }));
    } else {
      setWallet({
        address: '0x7A36b9c9fA5a...e91ff3C',
        ethBalance: 1.485,
        nyadCredits: 240,
        nftTier: 'Founders Tier 3',
        avatarSeed: 'nyad_04',
        connected: true
      });
    }
  };

  const handleClaimCredits = () => {
    setWallet((prev) => ({
      ...prev,
      nyadCredits: prev.nyadCredits + 50
    }));
  };

  const handleMintTicket = (eventId: string, priceEth: number) => {
    setWallet((prev) => ({
      ...prev,
      ethBalance: parseFloat((prev.ethBalance - priceEth).toFixed(4)),
      nyadCredits: prev.nyadCredits + 10 // bonus for minting
    }));
    setMintedEvents((prev) => [...prev, eventId]);

    // Update tickets minted density inside event listing
    setEvents((prevEvents) =>
      prevEvents.map((evt) =>
        evt.id === eventId
          ? { ...evt, ticketsMinted: evt.ticketsMinted + 1 }
          : evt
      )
    );
  };

  const handleSetSelectedVenueById = (venueId: string) => {
    const found = venues.find((v) => v.id === venueId);
    if (found) {
      setSelectedVenue(found);
    }
  };

  return (
    <div className="min-h-screen bg-[#050608] text-[#F8F9FB] font-sans antialiased text-sm select-none pb-8 relative overflow-hidden">
      
      {/* Background Ambient Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#13253D] rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#3BA4FF] rounded-full blur-[150px] opacity-10"></div>
        {/* Digital Grid */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#13253D 1px, transparent 1px), linear-gradient(90deg, #13253D 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* 1. Cinematic Glass top header bar */}
      <header className="relative z-10 sticky top-0 bg-[#050608]/80 backdrop-blur-md border-b border-[#C8CED6]/10 px-4 md:px-10 py-5 flex items-center justify-between select-none">
        <div className="flex items-center gap-6">
          <span className="text-[#D8B26A] text-[11px] uppercase tracking-[0.3em] font-semibold" style={{ textShadow: '0 0 12px rgba(216, 178, 106, 0.4)' }}>SYST.v2.30</span>
          <div className="text-[11px] uppercase tracking-[0.3em] opacity-60 hidden md:block">40.7128° N, 74.0060° W</div>
        </div>

        {/* Serif High Fashion Menu links */}
        <div className="flex items-center gap-6 md:gap-12 font-serif italic text-sm md:text-lg">
          <span className="hover:text-[#D8B26A] cursor-pointer transition-colors">Circuits</span>
          <span className="hover:text-[#D8B26A] cursor-pointer transition-colors">Privé</span>
          <span className="hover:text-[#D8B26A] cursor-pointer text-[#D8B26A] transition-colors">Ecosystem</span>
        </div>

        {/* Active connection & dynamic editorial clock */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            {wallet.connected ? (
              <div 
                onClick={handleConnectWallet}
                className="px-4 py-1.5 border border-[#D8B26A]/40 rounded-full text-[10px] tracking-widest uppercase font-bold text-[#D8B26A] cursor-pointer hover:bg-[#D8B26A]/5 transition-colors"
              >
                0x71...59FE Connected
              </div>
            ) : (
              <div 
                onClick={handleConnectWallet}
                className="px-4 py-1.5 border border-red-500/40 rounded-full text-[10px] tracking-widest uppercase font-bold text-red-400 cursor-pointer hover:bg-red-500/5 transition-colors animate-pulse"
              >
                No Portal Link
              </div>
            )}
          </div>
          <div className="text-sm md:text-xl font-light tracking-tighter text-[#F8F9FB] font-mono whitespace-nowrap">
            {currentTime ? currentTime.split(' NYC')[0] : '23:42:01'}
          </div>
        </div>
      </header>

      {/* 2. Headline Hero Panel: Couture Luxury magazine style */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-6 text-center select-none">
        <h2 className="text-[11px] uppercase tracking-[0.8em] text-[#D8B26A] mb-4 opacity-80 font-mono">
          OPERATING SYSTEM OF THE METROPOLIS
        </h2>
        <h1 className="text-5xl md:text-8xl lg:text-[100px] leading-[0.85] font-serif uppercase tracking-tight text-white mb-2">
          New York<br/>
          <span className="italic font-light">After Dark</span>
        </h1>
        <div className="flex items-center justify-center gap-4 mt-8 mb-6">
          <div className="h-[1px] w-12 bg-[#D8B26A]/40"></div>
          <span className="text-[11px] uppercase tracking-[0.4em] font-medium italic text-[#D8B26A]">Est. 2030 Manhattan Protocol</span>
          <div className="h-[1px] w-12 bg-[#D8B26A]/40"></div>
        </div>
        <p className="text-xs md:text-sm text-[#C8CED6]/50 max-w-2xl mx-auto font-sans tracking-wide font-light leading-relaxed">
          Flowing networks, luxury clubbing, on-chain reservation ledgers, and live telemetry vectors of Manhattan. Powered by decentralized AI curation algorithms.
        </p>
      </div>

      {/* 3. Core Dashboard Layout Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">

        {/* Map Header + Filter controls */}
        <section className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#0C1320] to-transparent p-3 rounded-xl border border-[#13253D]/35">
            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-[#3BA4FF]" />
              <span className="text-[10px] font-mono tracking-widest text-slate-300 font-bold uppercase">Manhattan Spatial telemetry Grid</span>
            </div>

            {/* Metric filters to toggle on Map nodes */}
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono text-gray-500">SORT PLOT:</span>
              <div className="flex gap-1">
                {[
                  { value: 'all', label: 'All Venues' },
                  { value: 'premium', label: 'NFT Gate Only' },
                  { value: 'capacity', label: 'Capacity Alert (>80%)' },
                  { value: 'vibe', label: 'Token Scale (>=20 NYAD)' }
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setActiveMetricsFilter(item.value)}
                    className={`px-2 py-0.5 rounded text-[8.5px] font-mono uppercase tracking-wider transition-all border cursor-pointer ${activeMetricsFilter === item.value ? 'bg-[#3BA4FF]/10 border-[#3BA4FF] text-[#3BA4FF]' : 'border-[#13253D]/40 text-gray-500 hover:text-gray-300'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* wide Metropolis Map */}
          <CityMap 
            selectedVenue={selectedVenue} 
            onSelectVenue={setSelectedVenue} 
            activeMetricsFilter={activeMetricsFilter} 
          />
        </section>

        {/* Multi-Component split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          
          {/* Column A: Events Grid list (Left, covers 3/5 width) */}
          <section className="lg:col-span-3 space-y-4">
            <EventGrid 
              events={events} 
              wallet={wallet} 
              mintedEvents={mintedEvents} 
              onMintTicket={handleMintTicket}
              onSetSelectedVenueById={handleSetSelectedVenueById}
            />
          </section>

          {/* Column B: Interactive Panels (Right, covers 2/5 width) */}
          <section className="lg:col-span-2 flex flex-col gap-4">
            
            {/* Interactive Tab bar for AI Curator / Wallet connect */}
            <div className="bg-[#0C1320]/60 border border-[#13253D]/50 rounded-xl p-1 flex gap-1">
              <button
                onClick={() => setRightPanelTab('curator')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${rightPanelTab === 'curator' ? 'bg-[#D8B26A]/10 border border-[#D8B26A]/30 text-[#D8B26A]' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>AI Curator</span>
              </button>
              <button
                onClick={() => setRightPanelTab('profile')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${rightPanelTab === 'profile' ? 'bg-[#3BA4FF]/10 border border-[#3BA4FF]/35 text-[#3BA4FF]' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Web3 Registry</span>
              </button>
            </div>

            {/* Responsive Frame container */}
            <div className="h-[500px]">
              {rightPanelTab === 'curator' ? (
                <AICurator />
              ) : (
                <WalletConnect 
                  wallet={wallet} 
                  onConnectWallet={handleConnectWallet}
                  onClaimCredits={handleClaimCredits}
                  mintedEvents={mintedEvents}
                  allEvents={events}
                />
              )}
            </div>

          </section>

        </div>

        {/* 4. Secondary Horizontal telemetry stats: Analytics & Logs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnalyticsPanel />
          <ActivityFeed />
        </div>

        {/* 5. Custom Spectral Soundtrack audio controller */}
        <section className="bg-black py-1">
          <AudioPlayer />
        </section>

      </main>

      {/* Footer copyright */}
      <footer className="relative z-10 w-full border-t border-[#C8CED6]/10 flex flex-col md:flex-row items-center justify-between px-4 md:px-10 py-6 gap-6 bg-black/40 backdrop-blur-md mt-16 select-none">
        
        {/* Connection status */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#F8F9FB] font-mono">Mainnet Stable</span>
        </div>

        {/* Dynamic moving luxury marquee ticker */}
        <div className="flex-1 overflow-hidden whitespace-nowrap hidden md:flex items-center text-[10px] uppercase tracking-[0.2em] opacity-40">
          <div className="animate-marquee whitespace-nowrap flex gap-12 font-mono">
            <span>• NO LIMITS • THE CITY NEVER SLEEPS • SECURE CONNECT 2.0 • LIQUID REALITY • NYAD GOVERNANCE LIVE •</span>
            <span>• NO LIMITS • THE CITY NEVER SLEEPS • SECURE CONNECT 2.0 • LIQUID REALITY • NYAD GOVERNANCE LIVE •</span>
          </div>
        </div>

        {/* Global telemetry coordinate vectors */}
        <div className="flex gap-6 flex-shrink-0">
          <div className="text-[10px] font-mono tracking-tighter text-gray-500 hover:text-[#D8B26A] transition-colors">X-COORDINATE: 82.221</div>
          <div className="text-[10px] font-mono tracking-tighter text-gray-500 hover:text-[#D8B26A] transition-colors">Y-COORDINATE: 19.458</div>
        </div>

      </footer>

    </div>
  );
}
