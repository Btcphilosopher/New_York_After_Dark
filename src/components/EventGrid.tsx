import { useState } from 'react';
import { ClubEvent, UserWallet } from '../types';
import { Calendar, Users, Eye, Sparkles, Navigation, AlertCircle, CheckCircle2, Loader2, CreditCard } from 'lucide-react';

interface EventGridProps {
  events: ClubEvent[];
  wallet: UserWallet;
  mintedEvents: string[];
  onMintTicket: (eventId: string, priceEth: number) => void;
  onSetSelectedVenueById: (venueId: string) => void;
}

export default function EventGrid({ events, wallet, mintedEvents, onMintTicket, onSetSelectedVenueById }: EventGridProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'exclusive' | 'techno' | 'art' | 'vip'>('all');
  const [transactionState, setTransactionState] = useState<{ id: string | null; state: 'idle' | 'signing' | 'mining' | 'success' }>({
    id: null,
    state: 'idle'
  });

  const handleMintInitiate = (e: ClubEvent) => {
    if (!wallet.connected) {
      alert('🔒 Access Restricted: Please establish a secure Web3 Identity Core first using the Wallet panel.');
      return;
    }

    if (wallet.ethBalance < e.ticketPriceEth) {
      alert('❌ Refraction Error: Insufficient $ETH balance to complete this block transaction.');
      return;
    }

    // Step-by-step transaction simulation
    setTransactionState({ id: e.id, state: 'signing' });

    setTimeout(() => {
      setTransactionState({ id: e.id, state: 'mining' });
      
      setTimeout(() => {
        onMintTicket(e.id, e.ticketPriceEth);
        setTransactionState({ id: e.id, state: 'success' });

        setTimeout(() => {
          setTransactionState({ id: null, state: 'idle' });
        }, 1500);

      }, 1400);
    }, 1000);
  };

  const filteredEvents = events.filter((e) => {
    if (activeFilter === 'all') return true;
    return e.category === activeFilter;
  });

  return (
    <div className="space-y-4">
      
      {/* Title & Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#C8CED6]/10 pb-3.5">
        <div className="flex items-center gap-2 select-none">
          <Calendar className="w-4 h-4 text-[#D8B26A]" />
          <h3 className="text-xs font-mono font-bold tracking-wider text-[#D8B26A] uppercase">Tonight's Sovereign Itineraries</h3>
        </div>

        {/* Categories Chips */}
        <div className="flex flex-wrap gap-1.5 select-none">
          {(['all', 'exclusive', 'techno', 'art', 'vip'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 py-1 text-[9px] font-mono rounded-full border uppercase tracking-widest transition-all cursor-pointer ${activeFilter === cat ? 'bg-[#D8B26A]/10 border-[#D8B26A] text-[#D8B26A]' : 'border-[#C8CED6]/10 hover:border-[#D8B26A]/30 text-[#C8CED6]/60'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEvents.map((e) => {
          const isMinted = mintedEvents.includes(e.id);
          const isPending = transactionState.id === e.id;
          
          return (
            <div 
              key={e.id}
              className="group bg-[#050608]/90 border border-[#C8CED6]/10 rounded-2xl overflow-hidden hover:border-[#D8B26A]/40 transition-all duration-300 flex flex-col justify-between shadow-2xl"
            >
              
              {/* Event Image Banner with parallax gradient overlay */}
              <div className="relative h-40 overflow-hidden bg-slate-900">
                <img 
                  src={e.image} 
                  alt={e.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700 select-none"
                />
                
                {/* Champagne Gold or Sapphire highlight tag */}
                <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-md border px-2.5 py-0.5 rounded-full text-[8px] font-mono font-bold tracking-widest uppercase flex items-center gap-1.5 select-none" style={{ borderColor: e.vibeAccent, color: e.vibeAccent }}>
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>{e.category}</span>
                </span>

                {/* Live Capacity/Availability badge */}
                <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-[#C8CED6]/10 text-[#C8CED6]/90 px-2.5 py-0.5 rounded-full text-[8.5px] font-mono flex items-center gap-1 select-none">
                  <span className="h-1.5 w-1.5 rounded-full animate-pulse bg-emerald-400" />
                  <span>{e.ticketsTotal - e.ticketsMinted} passes left</span>
                </span>

                {/* Inner vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1320] via-transparent to-transparent" />
                
                {/* Location trigger hover */}
                <button
                  onClick={() => onSetSelectedVenueById(e.venueId)}
                  className="absolute bottom-3 left-3 bg-black/80 hover:bg-[#D8B26A]/20 hover:text-[#D8B26A] hover:border-[#D8B26A]/40 transition-colors border border-[#C8CED6]/10 rounded-full px-2.5 py-1 text-[8px] font-mono tracking-widest uppercase flex items-center gap-1 select-none cursor-pointer"
                >
                  <Navigation className="w-2 mx-0.5" />
                  <span>MAP_COORD: ({e.venueName.substring(0, 10)})</span>
                </button>
              </div>

              {/* Event Content Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-serif font-semibold tracking-tight text-white mb-2 leading-snug">{e.title}</h4>
                  
                  {/* Music Artists lists */}
                  <div className="flex flex-wrap gap-1 mb-3.5 select-none font-mono">
                    {e.artists.map((art, idx) => (
                      <span key={idx} className="bg-white/5 text-[8.5px] font-mono text-[#C8CED6]/70 px-2.2 py-0.5 rounded-full border border-[#C8CED6]/10">
                        {art}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Time & On-Chain VIP Mint gate details */}
                <div className="border-t border-[#C8CED6]/10 pt-3.5 flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="text-gray-500 text-[8.5px] block uppercase">Scheduled Wave</span>
                    <span className="text-[#C8CED6]/90 font-medium text-[10px] mt-0.5 block">{e.time}</span>
                  </div>

                  {/* Mint Button / Transaction flow states */}
                  <div>
                    {isMinted ? (
                      <div className="text-emerald-400 font-bold text-[10px] flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full select-none">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>MINTED PASS</span>
                      </div>
                    ) : isPending ? (
                      /* Transaction simulation in progress banner */
                      <div className="text-[#D8B26A] font-bold text-[10px] flex items-center gap-1.5 bg-[#D8B26A]/15 border border-[#D8B26A]/40 px-3 py-1.5 rounded-full select-none">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>
                          {transactionState.state === 'signing' ? 'Signing Tx...' : 
                           transactionState.state === 'mining' ? 'Mining Block...' : 'Verified!'}
                        </span>
                      </div>
                    ) : (
                      /* Native RSVP mint actions */
                      <button
                        onClick={() => handleMintInitiate(e)}
                        className="px-3.5 py-1.5 rounded-full bg-[#D8B26A] hover:bg-[#B98942] text-black font-semibold text-[10px] tracking-wider transition-all cursor-pointer flex items-center gap-1.5 uppercase font-mono shadow-[0_4px_12px_rgba(216,178,106,0.15)]"
                      >
                        <CreditCard className="w-3 h-3" />
                        <span>Mint • {e.ticketPriceEth} ETH</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
