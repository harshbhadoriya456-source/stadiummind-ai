import { useState, useRef, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Radio, ArrowUpRight, Shield, Globe, Cpu, Zap, Activity } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  // Spotlight Hover effect tracking for the main immersive card
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <div className="relative min-h-screen text-[#F3F4F6] flex flex-col justify-between px-8 lg:px-16 py-10 z-10 font-sans selection:bg-[#00E5FF]/20">
      
      {/* 1. Header Bar: Minimal, High-Precision */}
      <header className="flex justify-between items-center w-full max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center space-x-4"
        >
          {/* Breathing Hex/Square Emblem */}
          <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.02] border border-white/10 overflow-hidden">
            <span className="font-display font-light text-sm tracking-wider text-white">S</span>
            <span className="font-display font-light text-xs text-[#00E5FF]">M</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00E5FF]/10 to-transparent animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-light tracking-widest text-sm text-white uppercase">STADIUMMIND</h1>
              <span className="text-[9px] font-mono font-semibold text-[#00E5FF] px-1 bg-[#00E5FF]/10 rounded">AI</span>
            </div>
            <p className="text-[9px] font-mono tracking-[0.25em] text-white/40 uppercase">Miami Operations Sector · Host City 2026</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex items-center space-x-6"
        >
          <div className="hidden md:flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.02] border border-white/5 text-[10px] font-mono text-white/60 tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF9C] animate-ping" />
            SECURE CLOUD-CORE ONLINE
          </div>
          <button 
            onClick={onEnter}
            className="relative px-5 py-2 rounded-lg text-xs font-mono tracking-widest font-semibold bg-[#00E5FF] text-black hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-500 flex items-center gap-1.5 overflow-hidden group cursor-pointer"
          >
            LAUNCH
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      </header>

      {/* 2. Hero Body: Cinematic showcase focusing on the huge Stadium Hero and elegant typography */}
      <main className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center text-center my-auto py-8">
        
        {/* Subtle, floating micro-tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 mb-8 hover:border-white/10 transition-colors"
        >
          <Radio className="w-3 h-3 text-[#00E5FF] animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-white/50">Tactical Crowd & Security Control Core</span>
        </motion.div>

        {/* Exquisite display text */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="max-w-4xl relative"
        >
          {/* Elegantly integrated background calligraphy script watermarks */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-16 font-calligraphy text-6xl sm:text-8xl lg:text-[110px] text-[#00E5FF]/[0.02] tracking-wide pointer-events-none select-none italic whitespace-nowrap leading-none">
            grand colosseum twin
          </div>

          <h2 className="font-display font-light text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white mb-6 leading-[1.05]">
            <span className="font-serif italic font-light text-white/90">The Arena is</span> <br />
            <span className="font-decorative tracking-wider font-bold bg-gradient-to-b from-[#00E5FF] via-white to-white/50 bg-clip-text text-transparent">Autonomous.</span>
          </h2>

          <p className="text-white/50 text-sm sm:text-base lg:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-sans font-light">
            An operating system for high-density arenas. Powered by cooperative AI agents that orchestrate crowd flows, transit networks, and security dispatches in absolute real-time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-14">
            <button 
              onClick={onEnter}
              className="w-full sm:w-auto px-10 py-4.5 rounded-xl bg-white text-black font-semibold font-display tracking-wider hover:bg-[#00E5FF] hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] transition-all duration-500 flex items-center justify-center gap-2.5 group cursor-pointer"
            >
              <span>ACCESS COMMAND CONSOLE</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* Massive Interactive Spotlight Showcase Panel - No dense boilerplate lists */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full max-w-5xl rounded-2xl bg-white/[0.015] border border-white/[0.06] backdrop-blur-md p-8 md:p-12 overflow-hidden transition-all duration-500 shadow-2xl hover:border-white/10 group select-none"
        >
          {/* Interactive Mouse Glow Spotlight */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            style={{
              background: `radial-gradient(450px circle at ${coords.x}px ${coords.y}px, rgba(0, 229, 255, 0.08), transparent 80%)`
            }}
          />

          {/* Inner Light reflection vector */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Showcase details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left relative z-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-[#00FF9C]/10 border border-[#00FF9C]/20 text-[9px] font-mono text-[#00FF9C] tracking-widest font-bold">
                SYSTEM TWIN PREVIEW
              </div>
              <h3 className="font-display font-normal text-2xl text-white tracking-tight">
                Palantir Gotham meets <br/>
                <span className="font-extrabold text-[#00E5FF]">FIFA World Cup Tech.</span>
              </h3>
              <p className="text-xs text-white/40 leading-relaxed font-light">
                Monitor live gate arrival surges, telemetry charts, and coordinate field teams with an organic spatial representation of the stadium. Experience zero operational delay.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs">
                  <Cpu className="w-4 h-4 text-[#00FF9C]" />
                  <span className="text-white/70 font-light">4 Cooperative AI Agents Reasoning Real-Time</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <Zap className="w-4 h-4 text-[#FFA726]" />
                  <span className="text-white/70 font-light">Dynamic Decision-Trace Reasoning Trees</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <Shield className="w-4 h-4 text-[#FF5A5A]" />
                  <span className="text-white/70 font-light">Immediate Ground Team Routing Protocols</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Spatial Map preview inside the card */}
            <div className="lg:col-span-7 h-64 md:h-80 rounded-xl bg-black/40 border border-white/5 relative overflow-hidden p-6 flex flex-col justify-between">
              {/* Dynamic Scanning Grid */}
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '16px 16px'
              }} />
              
              {/* Radial center overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.04),transparent_65%)] pointer-events-none" />

              <div className="flex justify-between items-start z-10 pointer-events-none">
                <div>
                  <span className="text-[8px] font-mono tracking-widest text-white/40 block">SPATIAL SCAN</span>
                  <span className="text-xs font-mono font-medium text-white tracking-tight">HARD ROCK STADIUM</span>
                </div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[#00FF9C] flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-[#00FF9C] animate-pulse" />
                  SYNCING...
                </span>
              </div>

              {/* Central Vector Ellipses to simulate scanning */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <svg width="400" height="200" viewBox="0 0 400 200" className="animate-pulse">
                  <ellipse cx="200" cy="100" rx="160" ry="70" stroke="#00E5FF" strokeWidth="1" strokeDasharray="4 4" />
                  <ellipse cx="200" cy="100" rx="120" ry="50" stroke="#00E5FF" strokeWidth="1.5" />
                  <line x1="200" y1="30" x2="200" y2="170" stroke="rgba(0, 229, 255, 0.15)" strokeWidth="1" />
                  <circle cx="280" cy="80" r="4" fill="#FF5A5A" />
                  <circle cx="120" cy="120" r="4" fill="#00FF9C" />
                </svg>
              </div>

              <div className="flex justify-between items-end z-10 text-[8px] font-mono text-white/30">
                <span>LATENCY: 4MS</span>
                <span>SECURE HOST: USA-MIA-01</span>
                <span>GRID: ACTIVE_RESOLVE</span>
              </div>
            </div>
          </div>
        </motion.div>

      </main>

      {/* 3. Footer Bar: Elegant, structural */}
      <footer className="w-full max-w-7xl mx-auto border-t border-white/[0.05] pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-white/30 tracking-widest uppercase">
        <div className="flex items-center space-x-6 mb-4 md:mb-0">
          <span className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#00E5FF]" />
            MIAMI · NEW YORK · MEXICO CITY HOSTS
          </span>
          <span>·</span>
          <span>OPERATIONAL CLOUD v2.4</span>
        </div>
        <div>
          <span>SECURED LOCK VIA AUTONOMOUS SYSTEMS</span>
        </div>
      </footer>

    </div>
  );
}
