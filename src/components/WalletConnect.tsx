import { useState } from 'react';
import { UserWallet, ClubEvent } from '../types';
import { Wallet, ShieldCheck, Award, Zap, Award as Badge, Milestone, Gift, User, CheckCircle2 } from 'lucide-react';

interface WalletConnectProps {
  wallet: UserWallet;
  onConnectWallet: () => void;
  onClaimCredits: () => void;
  mintedEvents: string[]; // List of event IDs minted
  allEvents: ClubEvent[];
}

export default function WalletConnect({ wallet, onConnectWallet, onClaimCredits, mintedEvents, allEvents }: WalletConnectProps) {
  const [claiming, setClaiming] = useState(false);
  const [showQr, setShowQr] = useState<string | null>(null);

  const handleClaim = () => {
    setClaiming(true);
    setTimeout(() => {
      onClaimCredits();
      setClaiming(false);
    }, 1200);
  };

  const activeTickets = allEvents.filter((e) => mintedEvents.includes(e.id));

  return (
    <div className="bg-[#050608]/90 border border-[#C8CED6]/10 rounded-2xl p-5 text-[#F8F9FB] flex flex-col justify-between h-full hover:border-[#D8B26A]/20 transition-all duration-300 relative overflow-hidden shadow-2xl">
      
      {/* Decorative gold background glow for Founder membership status */}
      {wallet.connected && (
        <div className="absolute -right-20 -top-20 w-44 h-44 bg-[#D8B26A]/10 rounded-full blur-3xl pointer-events-none" />
      )}

      <div>
        {/* Header Block */}
        <div className="flex items-center justify-between border-b border-[#C8CED6]/10 pb-3 mb-3.5 select-none">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-[#D8B26A]" />
            <span className="text-[10px] font-mono tracking-widest text-[#C8CED6]/90 font-bold uppercase">SECURE SOVEREIGN WALLET</span>
          </div>
          <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">
            {wallet.connected ? '● Decentralized' : '○ Locked'}
          </span>
        </div>

        {/* Not Connected State */}
        {!wallet.connected ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#13253D]/30 border border-[#C8CED6]/10 flex items-center justify-center text-[#D8B26A] mb-3 animate-pulse">
              <Zap className="w-6 h-6" />
            </div>
            <h4 className="text-xs font-serif text-[#C8CED6]/90 mb-1">Verify On-Chain Identity</h4>
            <p className="text-[10px] text-gray-500 max-w-xs mb-4 leading-relaxed">
              Unlock live coordinate-tracking, VIP digital boarding keys, and AI-composition filters by linking your Web3 identity passport.
            </p>
            <button
              onClick={onConnectWallet}
              className="px-5 py-2 rounded-full bg-[#D8B26A] hover:bg-[#B98942] text-black font-semibold text-xs tracking-wider transition-all shadow-[0_4px_16px_rgba(216,178,106,0.2)] flex items-center gap-2 cursor-pointer uppercase font-mono"
            >
              <Wallet className="w-4 h-4" />
              <span>Connect Core Ident</span>
            </button>
          </div>
        ) : (
          /* Connected State */
          <div className="space-y-4">
            
            {/* Identity badge, GQ magazine style layout */}
            <div className="flex items-center gap-3 bg-white/5 border border-[#C8CED6]/10 p-3 rounded-xl">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#D8B26A] to-amber-950 flex items-center justify-center border border-[#D8B26A]/40 text-black font-bold text-sm">
                NY
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[8px] font-mono text-[#D8B26A] block uppercase font-bold tracking-widest">NYAD FOUNDER PASS • TIER 3</span>
                <span className="text-xs font-mono font-bold text-[#F8F9FB] truncate block mt-0.5">{wallet.address}</span>
                <span className="text-[8px] font-mono text-gray-500 mt-0.5 block flex items-center gap-1">
                  <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" /> Web3 Status verified
                </span>
              </div>
            </div>

            {/* Balances Display */}
            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono select-none">
              <div className="bg-white/5 border border-[#C8CED6]/10 p-2.5 rounded-xl">
                <span className="text-gray-500 text-[8px] uppercase block">Ethereum Core</span>
                <span className="text-white font-bold text-sm flex items-center gap-1 mt-0.5">
                  <span className="text-[#3BA4FF]">Ξ</span> {wallet.ethBalance.toFixed(3)} ETH
                </span>
              </div>
              <div className="bg-[#D8B26A]/5 border border-[#C8CED6]/10 p-2.5 rounded-xl">
                <span className="text-gray-500 text-[8px] uppercase block font-bold text-[#D8B26A]">Platform $NYAD</span>
                <span className="text-white font-bold text-sm flex items-center gap-1 mt-0.5">
                  <Zap className="w-3.5 h-3.5 text-[#D8B26A] fill-[#D8B26A]/10" /> {wallet.nyadCredits} Credits
                </span>
              </div>
            </div>

            {/* Claims Widget */}
            <div className="flex items-center justify-between border border-[#C8CED6]/10 p-3 rounded-xl bg-gradient-to-r from-white/5 to-transparent">
              <div>
                <span className="text-[9px] text-[#C8CED6]/90 block uppercase font-bold tracking-tight">Decentralized Yield</span>
                <p className="text-[8px] text-gray-500 mt-0.5">Claim +50 NYAD points every hour of the night.</p>
              </div>
              <button
                onClick={handleClaim}
                disabled={claiming}
                className="px-3.5 py-1.5 rounded-full bg-[#3BA4FF]/10 hover:bg-[#3BA4FF]/25 border border-[#3BA4FF]/35 text-[#3BA4FF] text-[9.5px] font-mono tracking-wider font-bold transition-all disabled:opacity-45 cursor-pointer flex items-center gap-1 uppercase"
              >
                {claiming ? 'Tx sync...' : 'Claim 50'}
                <Gift className="w-3 h-3" />
              </button>
            </div>

            {/* Verified minted VIP tickets panel */}
            <div className="select-none">
              <span className="text-[8px] font-mono text-gray-500 block uppercase tracking-widest mb-2 border-b border-[#C8CED6]/10 pb-1.5">Verified On-Chain VIP Tickets ({activeTickets.length})</span>
              {activeTickets.length === 0 ? (
                <div className="text-[9.5px] text-gray-500 italic py-3 text-center border border-dashed border-[#C8CED6]/10 rounded-xl">
                  No VIP Passes minted yet. Select any event below to mint a ticket.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-[140px] overflow-y-auto class-custom-scroll">
                  {activeTickets.map((t) => (
                    <div 
                      key={t.id} 
                      className="flex items-center justify-between border border-[#D8B26A]/35 bg-white/5 p-2 rounded-xl text-[9.5px] font-mono hover:border-[#D8B26A] transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="text-slate-300 font-bold block truncate">{t.title}</span>
                        <span className="text-emerald-400 text-[8px] block mt-0.5 truncate uppercase">Gas hash matches: 0x8b3fa...</span>
                      </div>
                      <button 
                        onClick={() => setShowQr(t.id)}
                        className="px-2.5 py-1 rounded-full border border-[#D8B26A]/40 hover:bg-[#D8B26A]/10 text-[#D8B26A] text-[8px] uppercase tracking-wider transition-all block cursor-pointer font-bold"
                      >
                        VIEW KEY
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}
      </div>

      {/* QR Ticket Key Dialog overlay */}
      {showQr && (
        <div className="absolute inset-0 z-30 bg-[#050608]/95 flex flex-col items-center justify-center p-4 animate-fade-in text-center">
          <span className="text-[9px] font-mono text-[#D8B26A] tracking-wider uppercase">VIP TICKET BOARDING KEY</span>
          <h5 className="text-xs font-serif text-white mt-1 mb-3">{allEvents.find((e) => e.id === showQr)?.title}</h5>
          
          {/* Handcrafted retro cyber-grid representation of a 2030 barcode */}
          <div className="bg-white p-3.5 rounded-2xl border border-white flex flex-col items-center select-none shadow-[0_0_24px_rgba(255,255,255,0.15)]">
            <div className="grid grid-cols-12 gap-[1.5px] w-28 h-28 bg-[#050608] p-1.5 rounded">
              {Array.from({ length: 144 }).map((_, i) => {
                const isBlack = (i % 2 === 0 && i % 3 !== 0) || i % 7 === 0 || i % 11 === 0 || i < 20 || i > 120;
                return (
                  <div 
                    key={i} 
                    className={`rounded-[1px] transition-all duration-300 ${isBlack ? 'bg-white' : 'bg-[#050608]'}`} 
                  />
                );
              })}
            </div>
            <span className="text-[#050608] text-[7.5px] font-mono block mt-2 tracking-widest uppercase font-bold">PASS_#0x3CA2D_2030</span>
          </div>

          <button
            onClick={() => setShowQr(null)}
            className="mt-4 px-3.5 py-1.5 rounded-full border border-red-500/20 text-red-500 hover:bg-red-500/10 text-[9px] font-mono tracking-wider transition-all cursor-pointer uppercase font-bold"
          >
            DISMISS PASS
          </button>
        </div>
      )}

      {/* Credit Footer */}
      <div className="mt-4 text-[7px] font-mono text-[#C8CED6]/20 select-none flex justify-between items-center border-t border-[#C8CED6]/10 pt-2 uppercase">
        <span>PASSPORT_SYS: V2.1_CORE</span>
        <span>NYAD DECENTRALIZED</span>
      </div>
    </div>
  );
}
