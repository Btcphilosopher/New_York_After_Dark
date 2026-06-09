import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Send, Sparkles, User, Loader2, Compass, AlertCircle } from 'lucide-react';

export default function AICurator() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'curator',
      text: 'Good evening. I am the NYAD Metropolitan Curator. Let me compose your night. Describe your aesthetic disposition, preferred acoustic frequencies, or required social density—and I will align Manhattan\'s grids for you.',
      timestamp: '11:42 PM'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;
    setErrorStatus(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/curator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            sender: m.sender,
            text: m.text
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Satellite Relay Timeout');
      }

      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: 'curator',
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorStatus('Tactical recalibration active. Displaying default line.');
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'curator',
          text: 'Our satellite relay is experiencing minor high-latitude refraction. Let me suggest Tonight\'s Sovereign Route: Initiate at **Metropolitan Art & Cyber** for local generative projections at 8:00 PM, transition to the high-voltage laser-dome at **PRYSM** for Tale Of Us at midnight, and conclude at **After Hours Chelsea** loft.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    { label: 'Deep House Midnight Loop', text: 'Curate a 3-step high-fashion deep house night cycle beginning at a rooftop.' },
    { label: 'Underground Brookyln Techno', text: 'Where can I find raw industrial techno and brutalist visual structures tonight?' },
    { label: 'Diamond Card Penthouse RSVP', text: 'What events require VIP NFT Tier 3 credentials or Token Entry gates?' }
  ];

  return (
    <div className="flex flex-col h-[500px] bg-[#050608]/90 border border-[#C8CED6]/10 rounded-2xl overflow-hidden shadow-2xl">
      
      {/* Title bar / GQ style branding */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0C1320] border-b border-[#C8CED6]/10">
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8B26A]/40"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D8B26A]"></span>
          </div>
          <span className="text-[10px] font-mono tracking-widest text-[#D8B26A] font-bold uppercase">AI COGNITIVE CONCIERGE</span>
        </div>
        <div className="text-[8px] font-mono text-[#C8CED6]/45 flex items-center gap-1 uppercase">
          <Sparkles className="w-2.5 h-2.5 text-[#D8B26A]" />
          <span>GEMINI 3.5 FLASH ENG</span>
        </div>
      </div>

      {/* Messages layout */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 class-custom-scroll bg-[#050608]/50"
      >
        {messages.map((m) => {
          const isCurator = m.sender === 'curator';
          return (
            <div 
              key={m.id} 
              className={`flex items-start gap-2.5 max-w-[85%] ${isCurator ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              <div 
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono border ${isCurator ? 'bg-[#050608] border-[#D8B26A]/40 text-[#D8B26A]' : 'bg-[#13253D]/40 border-[#3BA4FF]/40 text-white'}`}
              >
                {isCurator ? 'Ω' : 'U'}
              </div>
              
              <div className="flex flex-col space-y-1">
                <div 
                  className={`px-3.5 py-2.5 rounded-xl text-xs leading-relaxed font-sans ${isCurator ? 'bg-white/5 text-[#F8F9FB] border border-[#C8CED6]/10 rounded-tl-none font-light' : 'bg-gradient-to-br from-[#13253D]/30 to-[#0C1320]/30 text-[#F8F9FB] border border-[#C8CED6]/10 rounded-tr-none'}`}
                >
                  {/* Clean line render, rendering bold tags elegantly */}
                  <div className="whitespace-pre-wrap">
                    {m.text.split('**').map((chunk, index) => {
                      if (index % 2 === 1) {
                        return <strong key={index} className="text-[#D8B26A] font-semibold">{chunk}</strong>;
                      }
                      return chunk;
                    })}
                  </div>
                </div>
                <div className={`text-[8px] font-mono text-gray-500 uppercase tracking-wider ${isCurator ? 'text-left' : 'text-right'}`}>
                  {m.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex items-start gap-2.5 mr-auto">
            <div className="w-6 h-6 rounded-full bg-[#050608] border border-[#D8B26A]/40 text-[#D8B26A] flex items-center justify-center text-[10px] font-mono animate-spin-slow">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="px-3 py-2.5 rounded-xl text-xs bg-white/5 border border-[#C8CED6]/10 rounded-tl-none flex items-center gap-2 text-[#C8CED6]/60 font-mono">
              <span className="animate-bounce">•</span>
              <span className="animate-bounce [animation-delay:0.2s]">•</span>
              <span className="animate-bounce [animation-delay:0.4s]">•</span>
              <span className="text-[9px] uppercase tracking-widest text-[#D8B26A]/70">Curating Satellite Nodes...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggested chips panel */}
      <div className="p-2 border-t border-[#C8CED6]/10 bg-white/5 flex flex-wrap gap-1.5 overflow-x-auto select-none">
        {samplePrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => sendMessage(p.text)}
            className="px-2.5 py-1 text-[8px] font-mono bg-white/5 hover:bg-white/10 border border-[#C8CED6]/10 hover:border-[#D8B26A]/40 rounded-full text-[#C8CED6] transition-all whitespace-nowrap uppercase tracking-wider cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Input container */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center bg-[#050608]/90 border-t border-[#C8CED6]/10 p-2.5 gap-2"
      >
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Inquire after deep house, secret speakeasies, or heli taxis..."
          className="flex-1 bg-white/5 border border-[#C8CED6]/10 rounded-full px-4 py-2 text-xs text-white placeholder-gray-500 font-sans tracking-wide outline-none focus:border-[#D8B26A]/60 focus:ring-1 focus:ring-[#D8B26A]/30 transition-all font-light"
          disabled={loading}
        />
        <button
          type="submit"
          className="p-2 rounded-full bg-[#D8B26A] hover:bg-[#B98942] text-black transition-all flex items-center justify-center cursor-pointer disabled:opacity-44"
          disabled={!input.trim() || loading}
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
