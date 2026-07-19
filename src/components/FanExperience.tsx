import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, ShoppingBag, Sun, Sparkles, Check, ArrowRight, User } from 'lucide-react';
import { useMouseSpotlight } from '../hooks/useMouseSpotlight';
import { FOOD_ITEMS } from '../data/stadiumData';

export default function FanExperience() {
  const [activeTab, setActiveTab] = useState<'nav' | 'order' | 'tickets'>('nav');
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [aiNavReply, setAiNavReply] = useState('');
  const { ref: containerRef, handleMouseMove } = useMouseSpotlight<HTMLDivElement>();

  const handleAddToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => {
      const updated = { ...prev };
      if (updated[id] > 1) {
        updated[id] -= 1;
      } else {
        delete updated[id];
      }
      return updated;
    });
  };

  const totalCartValue = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = FOOD_ITEMS.find(f => f.id === id);
    return sum + (item ? item.price * Number(qty) : 0);
  }, 0);

  const handlePlaceOrder = () => {
    setIsOrdering(true);
    setTimeout(() => {
      setIsOrdering(false);
      setOrderPlaced(true);
      setCart({});
    }, 2000);
  };

  const handleAiNavQuery = (query: string) => {
    if (query.includes('transit') || query.includes('train')) {
      setAiNavReply('🤖 Companion Core: Exit C south wing → Take Escalator 4 directly to the MetLife West Transit platform. Train departing in 4 mins.');
    } else if (query.includes('food') || query.includes('eat')) {
      setAiNavReply('🤖 Companion Core: Sector C Concourse Food Court has 2 open bays with 3-minute queue times. Direct route plotted.');
    } else {
      setAiNavReply('🤖 Companion Core: Gate C (South) currently reports shortest security wait (3 mins). Path optimized.');
    }
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="flex flex-col items-center justify-center py-6 min-h-[750px] font-sans relative z-10 selection:bg-[#00E5FF]/20"
    >
      {/* Title & Concept Header */}
      <div className="text-center mb-8 max-w-xl">
        <span className="text-[10px] font-mono tracking-[0.3em] text-[#00E5FF] uppercase font-bold block mb-1">COMPANION APP SIMULATION</span>
        <h2 className="font-display font-light text-4xl text-white tracking-tight relative mt-1 inline-block">
          <span className="font-decorative">SPECTATOR HUB</span>
          <span className="font-calligraphy text-[#00E5FF] text-3xl font-light lowercase absolute -top-5 -right-6 rotate-[-5deg] opacity-65 select-none hidden sm:inline-block">companion</span>
        </h2>
        <p className="text-sm text-white/50 mt-2 font-light leading-relaxed">
          Simulating how fans navigate real-time queues, place hot concession orders, and harness live AI spatial routing on matchdays.
        </p>
      </div>

      {/* Elegant iPhone frame container */}
      <div 
        className="relative w-full max-w-[360px] h-[640px] rounded-[48px] bg-[#05070D] border-[8px] border-white/5 shadow-[0_30px_70px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col justify-between group"
        role="application"
        aria-label="Simulated Mobile Spectator Companion Interface"
      >
        
        {/* Dynamic Island Notch */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-40 flex items-center justify-center border border-white/5 shadow-inner" aria-hidden="true">
          <div className="w-2.5 h-2.5 bg-zinc-900 rounded-full mr-12 animate-pulse" />
          <div className="w-1.5 h-1.5 bg-zinc-900 rounded-full" />
        </div>

        {/* Dynamic phone screen background */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0A0D1A] to-[#04060C]" aria-hidden="true" />

        {/* Phone HUD Header */}
        <div className="pt-9 px-6 pb-3 flex justify-between items-center text-[10px] font-mono text-white/40 z-10 border-b border-b-white/[0.04]" aria-hidden="true">
          <span className="font-bold text-white/80">05:59</span>
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-[#00FF9C]/10 text-[#00FF9C] text-[8px] font-bold">5G ULTRA</span>
            <span className="w-2.5 h-4 bg-white/10 rounded-sm relative"><span className="absolute bottom-0 inset-x-0 bg-[#00FF9C] h-4/5 rounded-sm" /></span>
          </div>
        </div>

        {/* Core Mobile Screen Scroll Area */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-none scroll-smooth">
          
          {/* Match Status Card */}
          <section className="p-4 rounded-2xl bg-white/[0.015] border border-white/[0.04] backdrop-blur-md flex justify-between items-center text-left" aria-label="Current Match Details">
            <div>
              <span className="text-[8px] font-mono tracking-wider text-white/30 uppercase font-bold">QF MATCH #58</span>
              <div className="text-xs font-semibold text-white mt-0.5 font-display">ARGENTINA vs GERMANY</div>
              <span className="text-[10px] text-[#00FF9C] font-mono block mt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00FF9C] animate-pulse" aria-hidden="true" />
                Live: 2nd Half · 68'
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs font-extrabold text-white block font-display">1 - 0</span>
              <span className="text-[9px] text-white/30 block font-mono">Hard Rock Arena</span>
            </div>
          </section>

          <AnimatePresence mode="wait">
            
            {/* TAB 1: AI NAV & TIMINGS */}
            {activeTab === 'nav' && (
              <motion.div 
                key="nav"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-4"
              >
                {/* Weather widget */}
                <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.04] flex items-center justify-between text-[11px] text-left">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    <span className="text-white/70">Restroom Queue Index: <span className="text-white font-semibold">Low</span></span>
                  </div>
                  <span className="text-white/40" aria-label="74 degrees Fahrenheit, Clear">74°F · Clear</span>
                </div>

                {/* Queue times */}
                <section className="space-y-2" aria-labelledby="gate-waiting-times-header">
                  <span id="gate-waiting-times-header" className="text-[9px] font-mono tracking-widest text-white/30 block font-bold text-left uppercase">GATE SECURITY WAITING TIMES</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col justify-between text-left">
                      <span className="text-[10px] text-white/50 font-medium font-display">Gate B (East)</span>
                      <span className="text-sm font-semibold text-red-400 mt-1">24 mins</span>
                      <span className="text-[9px] text-white/30">Heavy flow surge</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.01] border border-white/[0.04] flex flex-col justify-between text-left">
                      <span className="text-[10px] text-white/50 font-medium font-display">Gate C (South)</span>
                      <span className="text-sm font-semibold text-[#00FF9C] mt-1">3 mins</span>
                      <span className="text-[9px] text-white/30">Optimal flow rate</span>
                    </div>
                  </div>
                </section>

                {/* AI Navigation Assistant Interaction */}
                <section className="p-4 rounded-xl bg-[#00E5FF]/5 border border-[#00E5FF]/10 space-y-2.5 text-left" aria-labelledby="ai-spatial-companion-header">
                  <span id="ai-spatial-companion-header" className="text-[9px] font-mono tracking-widest text-[#00E5FF] font-bold block flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#00E5FF]" aria-hidden="true" />
                    AI SPATIAL COMPANION
                  </span>
                  <p className="text-[10.5px] text-white/50 leading-normal font-light">
                    Select a matchday concern to run optimized waypoint calculations:
                  </p>
                  
                  <div className="flex flex-col gap-1.5" role="group" aria-label="Route queries">
                    <button 
                      type="button"
                      onClick={() => handleAiNavQuery('How do I walk to the transit train?')}
                      className="py-1.5 px-2.5 bg-white/[0.01] hover:bg-[#00E5FF]/10 text-left rounded-lg text-[9px] text-white/60 font-mono transition-all border border-white/[0.04] cursor-pointer block truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                    >
                      🗺️ Plot walk to MetLife West Transit?
                    </button>
                    <button 
                      type="button"
                      onClick={() => handleAiNavQuery('Where can I buy food without queuing?')}
                      className="py-1.5 px-2.5 bg-[#00FF9C]/5 hover:bg-[#00FF9C]/10 text-left rounded-lg text-[9px] text-white/60 font-mono transition-all border border-white/[0.04] cursor-pointer block truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C]"
                    >
                      🍔 Fast concession counters near me?
                    </button>
                  </div>

                  {aiNavReply && (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }}
                      role="status"
                      className="p-3 rounded-lg bg-black/60 border border-white/[0.04] text-[10.5px] text-cyan-200 font-mono leading-relaxed"
                    >
                      {aiNavReply}
                    </motion.div>
                  )}
                </section>
              </motion.div>
            )}

            {/* TAB 2: CONCESSIONS ORDERING */}
            {activeTab === 'order' && (
              <motion.div 
                key="order"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-mono tracking-widest text-white/30 font-bold uppercase">EXPRESS SEAT DELIVERY</span>
                  <span className="text-[9px] font-mono text-[#00FF9C] font-bold bg-[#00FF9C]/10 px-2 py-0.5 rounded">FAST LINE</span>
                </div>

                {orderPlaced ? (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    role="status"
                    className="p-5 rounded-2xl bg-[#00FF9C]/5 border border-[#00FF9C]/15 text-center space-y-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#00FF9C]/10 text-[#00FF9C] flex items-center justify-center mx-auto border border-[#00FF9C]/20" aria-hidden="true">
                      <Check className="w-5 h-5" />
                    </div>
                    <div className="font-display font-medium text-white text-sm">Transaction Authorized</div>
                    <p className="text-[10.5px] text-white/50 leading-relaxed font-light">
                      Collect at Seat-Side pickup counter #3 in Concourse C. Estimated prep time: <span className="text-[#00FF9C] font-semibold">6 mins</span>.
                    </p>
                    <button 
                      type="button"
                      onClick={() => setOrderPlaced(false)}
                      className="mt-2 py-1.5 px-4 bg-white/5 hover:bg-white/10 text-white text-[10px] font-mono rounded-lg transition-all cursor-pointer border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C]"
                    >
                      NEW TRANSACTION
                    </button>
                  </motion.div>
                ) : (
                  <div className="flex flex-col gap-2" role="group" aria-label="Food products">
                    <ul className="space-y-2">
                      {FOOD_ITEMS.map((item) => (
                        <li key={item.id} className="p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/[0.04] flex items-center justify-between">
                          <div className="flex items-center gap-2.5 text-left">
                            <span className="text-xl" role="img" aria-label={item.category}>{item.image}</span>
                            <div>
                              <div className="text-xs font-semibold text-white font-display">{item.name}</div>
                              <span className="text-[9px] text-white/40 font-mono">${item.price.toFixed(2)}</span>
                            </div>
                          </div>

                          {/* Quantity Counter */}
                          <div className="flex items-center gap-2">
                            {cart[item.id] ? (
                              <>
                                <button 
                                  type="button"
                                  onClick={() => handleRemoveFromCart(item.id)}
                                  aria-label={`Remove one ${item.name} from cart`}
                                  className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                                >
                                  -
                                </button>
                                <span className="text-xs font-mono text-white w-4" aria-label={`${cart[item.id]} selected`}>{cart[item.id]}</span>
                              </>
                            ) : null}
                            <button 
                              type="button"
                              onClick={() => handleAddToCart(item.id)}
                              aria-label={`Add ${item.name} to cart`}
                              className="w-5 h-5 rounded-full bg-[#00FF9C]/10 border border-[#00FF9C]/20 text-[#00FF9C] hover:bg-[#00FF9C] hover:text-black flex items-center justify-center text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C]"
                            >
                              +
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Cart checkout */}
                    {totalCartValue > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3.5 rounded-xl bg-[#00FF9C]/5 border border-[#00FF9C]/15 mt-2 space-y-3"
                      >
                        <div className="flex justify-between items-center text-xs font-mono text-white">
                          <span>TOTAL VALUE:</span>
                          <span className="font-bold text-base text-[#00FF9C] font-display" aria-label={`Total amount: ${totalCartValue.toFixed(2)} dollars`}>${totalCartValue.toFixed(2)}</span>
                        </div>
                        
                        <button 
                          type="button"
                          onClick={handlePlaceOrder}
                          disabled={isOrdering}
                          className="w-full py-2.5 bg-[#00FF9C] hover:bg-[#00E5FF] text-black font-semibold rounded-xl text-xs font-display tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                        >
                          {isOrdering ? 'TRANSACTING WITH APPLE PAY...' : 'PAY WITH APPLE PAY'}
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 3: TICKETS */}
            {activeTab === 'tickets' && (
              <motion.div 
                key="tickets"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-4"
              >
                <span className="text-[9px] font-mono tracking-widest text-white/30 block font-bold text-left uppercase">VERIFIED FIFA WALLET CELL</span>

                {/* Simulated ticket card */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#121626] to-[#0D101C] border border-white/[0.08] space-y-4 shadow-2xl relative overflow-hidden" role="document" aria-label="Digital Match Ticket">
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />
                  
                  <div className="flex justify-between items-start pb-3 border-b border-white/[0.05] text-left">
                    <div>
                      <h4 className="text-white font-display font-semibold text-xs tracking-tight">FIFA World Cup 2026</h4>
                      <p className="text-[8px] text-cyan-300 font-mono tracking-wider font-bold">MATCH 58 · QF</p>
                    </div>
                    <span className="text-[9px] font-mono text-white/40">CATEGORY 1</span>
                  </div>

                  {/* QR Code Placeholder */}
                  <div className="bg-white p-3 rounded-xl w-32 h-32 mx-auto flex items-center justify-center border border-white/10" aria-label="Ticket secure barcode QR code">
                    <div className="relative w-full h-full flex flex-col justify-between p-1" aria-hidden="true">
                      <div className="grid grid-cols-6 gap-1 w-full h-full">
                        {Array.from({ length: 36 }).map((_, i) => (
                          <div 
                            key={i} 
                            className={`rounded-sm ${(i % 2 === 0 && i % 3 !== 0) || i === 0 || i === 5 || i === 30 || i === 35 ? 'bg-black' : 'bg-transparent'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-mono pt-3 border-t border-white/[0.05] text-white/40">
                    <div>
                      <span className="block text-white/20 text-[7px] font-bold">SECTOR</span>
                      <span className="font-bold text-white">SEC C</span>
                    </div>
                    <div>
                      <span className="block text-white/20 text-[7px] font-bold">ROW</span>
                      <span className="font-bold text-white">ROW 14</span>
                    </div>
                    <div>
                      <span className="block text-white/20 text-[7px] font-bold">SEAT</span>
                      <span className="font-bold text-white">SEAT 28</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

        {/* Phone Bottom Tab Bar Navigation */}
        <nav className="px-6 py-4 border-t border-white/[0.05] bg-black/80 backdrop-blur-md flex justify-between items-center z-10" aria-label="Mobile Companion Tabs">
          <button 
            type="button"
            onClick={() => { setActiveTab('nav'); setAiNavReply(''); }}
            aria-selected={activeTab === 'nav'}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-lg p-1 ${activeTab === 'nav' ? 'text-[#00E5FF]' : 'text-white/40 hover:text-white'}`}
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span className="text-[8.5px] font-mono font-semibold">Map Guide</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab('order')}
            aria-selected={activeTab === 'order'}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C] rounded-lg p-1 ${activeTab === 'order' ? 'text-[#00FF9C]' : 'text-white/40 hover:text-white'}`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="text-[8.5px] font-mono font-semibold">Concessions</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab('tickets')}
            aria-selected={activeTab === 'tickets'}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg p-1 ${activeTab === 'tickets' ? 'text-amber-400' : 'text-white/40 hover:text-white'}`}
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span className="text-[8.5px] font-mono font-semibold">My Ticket</span>
          </button>
        </nav>

      </div>
    </div>
  );
}
