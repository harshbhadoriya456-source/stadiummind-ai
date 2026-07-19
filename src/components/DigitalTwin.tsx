import { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, AlertTriangle, Shield, CheckCircle, Activity, Wind, Target, Map, Radio } from 'lucide-react';

interface DigitalTwinProps {
  onTriggerIncident: (sector: string, type: string) => void;
  activeIncident: { sector: string; title: string; severity: string } | null;
  onClearIncident: () => void;
  crowdDensity: { [key: string]: number };
}

export default function DigitalTwin({ onTriggerIncident, activeIncident, onClearIncident, crowdDensity }: DigitalTwinProps) {
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const [activeCCTV, setActiveCCTV] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  // 3D holographic arena controls
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [rotateXOffset, setRotateXOffset] = useState(45);
  const [rotateZOffset, setRotateZOffset] = useState(-20);
  const [autoAngle, setAutoAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [centerX, setCenterX] = useState(400);
  const [centerY, setCenterY] = useState(300);

  // Auto rotation horizontal slow sway when idle
  useEffect(() => {
    let animationId: number;
    const animate = () => {
      setAutoAngle(prev => (prev + 0.012) % (Math.PI * 2));
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setCenterX(rect.width / 2);
      setCenterY(rect.height / 2);
    }
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Scanning bar timer
  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress(prev => (prev >= 100 ? 0 : prev + 1));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const sectors = [
    { id: 'Sector A', name: 'NORTH STAND', capacity: '91%', description: 'Low congestion. Turnstiles running fluent.', color: '#00FF9C', fillGlow: 'rgba(0, 255, 156, 0.04)' },
    { id: 'Sector B', name: 'EAST GATE & PLAZA', capacity: activeIncident && activeIncident.sector === 'Sector B' ? '98%' : '88%', description: 'VIP entrance surge. Heat level elevated.', color: activeIncident && activeIncident.sector === 'Sector B' ? '#FF5A5A' : '#FFA726', fillGlow: activeIncident && activeIncident.sector === 'Sector B' ? 'rgba(255, 90, 90, 0.15)' : 'rgba(255, 167, 38, 0.05)' },
    { id: 'Sector C', name: 'SOUTH CONCOURSE', capacity: '76%', description: 'Standard attendance. Concert zone optimal.', color: '#00FF9C', fillGlow: 'rgba(0, 255, 156, 0.04)' },
    { id: 'Sector D', name: 'WEST TRANSPORT HUB', capacity: '82%', description: 'Buses/Trains steady. High ingress stream.', color: '#00E5FF', fillGlow: 'rgba(0, 229, 255, 0.04)' },
  ];

  // Dynamic 3D coordinate transformations
  const swayZ = viewMode === '3d' ? Math.sin(autoAngle) * 5 : 0;
  const swayX = viewMode === '3d' ? Math.cos(autoAngle) * 1.5 : 0;
  const mouseTiltX = isHovered ? ((coords.y - centerY) / centerY) * -12 : 0;
  const mouseTiltY = isHovered ? ((coords.x - centerX) / centerX) * 12 : 0;

  const currentRotateX = viewMode === '3d' ? (rotateXOffset + mouseTiltX + swayX) : 0;
  const currentRotateY = viewMode === '3d' ? (mouseTiltY) : 0;
  const currentRotateZ = viewMode === '3d' ? (rotateZOffset + mouseTiltY + swayZ) : 0;

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full rounded-3xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl overflow-hidden shadow-2xl flex flex-col justify-between group py-8 px-8 select-none transition-all duration-500 hover:border-white/[0.08]" 
      style={{ minHeight: '660px', height: '74vh' }}
    >
      {/* Spotlight Hover Glow */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(800px circle at ${coords.x}px ${coords.y}px, rgba(0, 229, 255, 0.05), transparent 85%)`
        }}
      />

      {/* Elegantly placed calligraphic background watermarks */}
      <div className="absolute right-12 bottom-20 font-calligraphy text-7xl text-white/[0.02] tracking-wide pointer-events-none select-none italic">
        Tactical Arena
      </div>

      {/* Cybernetic Tech Details (Corner Brackets) */}
      <div className="absolute top-5 left-5 w-4 h-4 border-t border-l border-white/20 pointer-events-none" />
      <div className="absolute top-5 right-5 w-4 h-4 border-t border-r border-white/20 pointer-events-none" />
      <div className="absolute bottom-5 left-5 w-4 h-4 border-b border-l border-white/20 pointer-events-none" />
      <div className="absolute bottom-5 right-5 w-4 h-4 border-b border-r border-white/20 pointer-events-none" />

      {/* 1. HUD Header overlay */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 z-20 pointer-events-none">
        <div>
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#00E5FF] uppercase block font-bold">TACTICAL DIGITAL TWIN</span>
          <h3 className="font-display font-light text-3xl text-white tracking-tight mt-1 flex items-center gap-2 relative">
            <span className="font-decorative">HARD ROCK STADIUM</span>
            <span className="font-calligraphy text-[#00E5FF] text-3xl font-light lowercase absolute -top-7 right-0 rotate-[-4deg] opacity-65 select-none hidden md:inline-block">arena twin</span>
          </h3>
          <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest mt-1">Live spatial heat telemetry · v2.4.1</p>
        </div>

        <div className="flex flex-wrap gap-3 pointer-events-auto items-center">
          {/* Dimensional selector */}
          <div className="flex items-center bg-white/[0.01] border border-white/[0.04] rounded-xl p-0.5 backdrop-blur-md">
            <button
              onClick={() => setViewMode('2d')}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold tracking-wider transition-all cursor-pointer uppercase ${
                viewMode === '2d'
                  ? 'bg-white/10 text-white'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              2D FLAT
            </button>
            <button
              onClick={() => setViewMode('3d')}
              className={`px-3 py-1 rounded-lg text-[9px] font-mono font-bold tracking-wider transition-all cursor-pointer uppercase flex items-center gap-1 ${
                viewMode === '3d'
                  ? 'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 shadow-[0_0_12px_rgba(0,229,255,0.15)]'
                  : 'text-white/40 hover:text-white border border-transparent'
              }`}
            >
              <span className="w-1 h-1 rounded-full bg-[#00E5FF] animate-pulse" />
              3D ISOMETRIC
            </button>
          </div>

          {/* Active Incident Warning flashing */}
          {activeIncident ? (
            <span className="px-4 py-2 rounded-xl text-[10px] font-mono bg-[#FF5A5A]/10 border border-[#FF5A5A]/30 text-[#FF5A5A] flex items-center gap-2 animate-pulse font-bold tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A5A] shadow-[0_0_8px_#FF5A5A]" />
              {activeIncident.title.toUpperCase()} PROTOCOL DISPATCHED
            </span>
          ) : (
            <span className="px-4 py-2 rounded-xl text-[10px] font-mono bg-white/[0.01] border border-white/5 text-[#00FF9C] flex items-center gap-2 font-bold tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00FF9C] animate-ping" />
              STADIUM SPATIAL SCAN ACTIVE
            </span>
          )}

          {activeIncident && (
            <button 
              onClick={onClearIncident}
              className="px-4 py-2 rounded-xl text-[10px] font-mono bg-[#FF5A5A] text-black font-semibold hover:bg-white transition-all duration-300 cursor-pointer flex items-center gap-1.5 shadow-[0_4px_20px_rgba(255,90,90,0.3)] hover:shadow-white/25"
            >
              <CheckCircle className="w-4 h-4" />
              RESOLVE ALL
            </button>
          )}
        </div>
      </div>

      {/* Cybernetic holographic grid overlays */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(rgba(0, 229, 255, 0.05) 1.2px, transparent 1.2px)',
          backgroundSize: '28px 28px',
        }} />
        {/* Holographic Laser Sweeper line */}
        <div 
          className="absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00E5FF]/60 to-transparent shadow-[0_0_15px_rgba(0,229,255,0.5)]"
          style={{ top: `${scanProgress}%`, transition: 'top 0.1s linear' }}
        />
      </div>

      {/* 2. Interactive holographic stadium twin SVG */}
      <div className="flex-1 flex items-center justify-center relative z-10 my-4 w-full" style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}>
        {/* Floating Technical Stats (Left Side) */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 flex flex-col gap-5 text-left pointer-events-auto">
          <div className="p-4 rounded-xl bg-black/60 border border-white/5 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-[#00E5FF]" />
            <span className="text-[8px] font-mono text-white/35 block tracking-widest uppercase font-bold">WEATHER STATION</span>
            <div className="flex items-center gap-2 mt-1.5 text-white">
              <Wind className="w-4 h-4 text-[#00E5FF]" />
              <span className="text-xs font-mono font-bold tracking-tight">WND: NW 14 km/h</span>
            </div>
            <div className="text-[9px] font-mono text-white/50 mt-1">Temp: 24°C · Hum: 58%</div>
          </div>
          
          <div className="p-4 rounded-xl bg-black/60 border border-white/5 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-white/15" />
            <span className="text-[8px] font-mono text-white/35 block tracking-widest uppercase font-bold">SCAN COORDINATES</span>
            <div className="text-xs font-mono text-white/80 font-bold mt-1.5">LAT: 25.9580° N</div>
            <div className="text-xs font-mono text-white/80 font-bold mt-0.5">LON: 80.2389° W</div>
          </div>
        </div>

        {/* Floating Technical Stats (Right Side) */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-5 text-right pointer-events-auto">
          <div className="p-4 rounded-xl bg-black/60 border border-white/5 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 bottom-0 w-[2px] bg-[#00FF9C]" />
            <span className="text-[8px] font-mono text-white/35 block tracking-widest uppercase font-bold">CROWD ENGAGEMENT</span>
            <div className="flex items-center justify-end gap-2 mt-1.5 text-white">
              <span className="text-xs font-mono font-bold tracking-tight text-[#00FF9C]">ACTIVE ENGAGED</span>
              <Target className="w-4 h-4 text-[#00FF9C]" />
            </div>
            <div className="text-[9px] font-mono text-white/50 mt-1">Confidence: 98.6%</div>
          </div>
          
          <div className="p-4 rounded-xl bg-black/60 border border-white/5 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 bottom-0 w-[2px] bg-[#00E5FF]" />
            <span className="text-[8px] font-mono text-white/35 block tracking-widest uppercase font-bold">INGRESS RATE</span>
            <div className="text-xs font-mono text-white/80 font-bold mt-1.5">IN: +428 fans/min</div>
            <div className="text-xs font-mono text-white/80 font-bold mt-0.5">OUT: -12 fans/min</div>
          </div>
        </div>

        <motion.div
          animate={{
            rotateX: currentRotateX,
            rotateY: currentRotateY,
            rotateZ: currentRotateZ,
            scale: viewMode === '3d' ? 1.04 : 1,
            y: viewMode === '3d' ? -10 : 0
          }}
          transition={{ type: 'spring', damping: 28, stiffness: 85 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="w-full max-w-[760px] h-auto relative flex items-center justify-center"
        >
          <svg 
            viewBox="0 0 850 430" 
            className="w-full h-auto drop-shadow-[0_35px_70px_rgba(0,0,0,0.95)]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <defs>
              <radialGradient id="pitchGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00FF9C" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#00FF9C" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sectorBGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FF5A5A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FF5A5A" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sectorDGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="volunteerPath" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FF5A5A" stopOpacity="0.9" />
              </linearGradient>

              {/* Neon Glow Filters */}
              <filter id="neonGlowCyan" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="neonGlowRed" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="neonGlowGreen" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* LAYER 1: BACKGROUND GRID & CONCENTRIC telemetry (translateZ: -25px) */}
            <g style={{ transform: 'translateZ(-25px)', transformStyle: 'preserve-3d' }}>
              {activeIncident && activeIncident.sector === 'Sector B' && (
                <motion.circle 
                  cx="570" 
                  cy="185" 
                  r="140" 
                  fill="url(#sectorBGlow)" 
                  animate={{ opacity: [0.4, 0.85, 0.4] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <circle cx="230" cy="225" r="120" fill="url(#sectorDGlow)" className="opacity-75 pointer-events-none" />

              {/* Outer Stadium Ring Bezel */}
              <path 
                d="M 120,210 C 120,95 240,55 420,55 C 600,55 720,95 720,210 C 720,325 600,365 420,365 C 240,365 120,325 120,210 Z" 
                fill="none" 
                stroke="rgba(255, 255, 255, 0.03)" 
                strokeWidth="5" 
              />
              <path 
                d="M 110,210 C 110,75 230,35 420,35 C 610,35 730,75 730,210 C 730,345 610,385 420,385 C 230,385 110,345 110,210 Z" 
                fill="none" 
                stroke="#00E5FF" 
                strokeWidth="1.2" 
                className="opacity-20"
              />
            </g>

            {/* LAYER 2: MID-GROUND STADIUM STRUCTURE (translateZ: 0px) */}
            <g style={{ transform: 'translateZ(0px)', transformStyle: 'preserve-3d' }}>
              {/* SECTOR A (NORTH) */}
              <path 
                d="M 300,100 C 350,85 390,80 420,80 C 450,80 490,85 540,100 L 505,145 C 465,135 445,130 420,130 C 395,130 375,135 335,145 Z" 
                fill={selectedSector === 'Sector A' ? 'rgba(0, 255, 156, 0.16)' : 'rgba(0, 255, 156, 0.02)'} 
                stroke={selectedSector === 'Sector A' ? '#00FF9C' : 'rgba(0, 255, 156, 0.2)'}
                strokeWidth="1.5"
                filter={selectedSector === 'Sector A' ? 'url(#neonGlowGreen)' : undefined}
                className="cursor-pointer transition-all duration-300 hover:fill-emerald-500/10"
                onClick={() => setSelectedSector('Sector A')}
              />

              {/* SECTOR B (EAST) */}
              <path 
                d="M 560,110 C 625,140 660,175 660,210 C 660,245 625,280 560,310 L 515,260 C 550,245 570,230 570,210 C 570,190 550,175 515,160 Z" 
                fill={
                  activeIncident && activeIncident.sector === 'Sector B'
                    ? 'rgba(255, 90, 90, 0.22)'
                    : selectedSector === 'Sector B' ? 'rgba(255, 167, 38, 0.16)' : 'rgba(255, 167, 38, 0.02)'
                } 
                stroke={
                  activeIncident && activeIncident.sector === 'Sector B'
                    ? '#FF5A5A'
                    : selectedSector === 'Sector B' ? '#FFA726' : 'rgba(255, 167, 38, 0.2)'
                }
                strokeWidth="1.5"
                filter={
                  activeIncident && activeIncident.sector === 'Sector B'
                    ? 'url(#neonGlowRed)'
                    : selectedSector === 'Sector B' ? 'url(#neonGlowCyan)' : undefined
                }
                className="cursor-pointer transition-all duration-300 hover:fill-orange-500/10"
                onClick={() => setSelectedSector('Sector B')}
              />

              {/* SECTOR C (SOUTH) */}
              <path 
                d="M 540,320 C 490,335 450,340 420,340 C 390,340 350,335 300,320 L 335,275 C 375,285 395,290 420,290 C 445,290 465,285 505,275 Z" 
                fill={selectedSector === 'Sector C' ? 'rgba(0, 255, 156, 0.16)' : 'rgba(0, 255, 156, 0.02)'} 
                stroke={selectedSector === 'Sector C' ? '#00FF9C' : 'rgba(0, 255, 156, 0.2)'}
                strokeWidth="1.5"
                filter={selectedSector === 'Sector C' ? 'url(#neonGlowGreen)' : undefined}
                className="cursor-pointer transition-all duration-300 hover:fill-emerald-500/10"
                onClick={() => setSelectedSector('Sector C')}
              />

              {/* SECTOR D (WEST) */}
              <path 
                d="M 280,110 L 325,160 C 290,175 270,190 270,210 C 270,230 290,245 325,260 L 280,310 C 215,280 180,245 180,210 C 180,175 215,140 280,110 Z" 
                fill={selectedSector === 'Sector D' ? 'rgba(0, 229, 255, 0.16)' : 'rgba(0, 229, 255, 0.02)'} 
                stroke={selectedSector === 'Sector D' ? '#00E5FF' : 'rgba(0, 229, 255, 0.2)'}
                strokeWidth="1.5"
                filter={selectedSector === 'Sector D' ? 'url(#neonGlowCyan)' : undefined}
                className="cursor-pointer transition-all duration-300 hover:fill-cyan-500/10"
                onClick={() => setSelectedSector('Sector D')}
              />

              {/* Pitch field (Holographic core) */}
              <ellipse cx="420" cy="210" rx="110" ry="60" fill="url(#pitchGlow)" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
              <ellipse cx="420" cy="210" rx="90" ry="45" fill="none" stroke="rgba(0, 255, 156, 0.12)" strokeWidth="1" />
              <line x1="420" y1="165" x2="420" y2="255" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
              <circle cx="420" cy="210" r="15" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

              {/* Tactical paths & spectators moving */}
              {activeIncident && activeIncident.sector === 'Sector B' && (
                <motion.path 
                  d="M 420,290 C 490,290 530,260 540,210" 
                  fill="none" 
                  stroke="url(#volunteerPath)" 
                  strokeWidth="3.5" 
                  strokeDasharray="8 6"
                  animate={{ strokeDashoffset: [-60, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
              )}

              {/* Drifting patrol dots */}
              <motion.circle 
                r="4" 
                fill="#00FF9C" 
                animate={{
                  cx: [340, 500, 500, 340, 340],
                  cy: [145, 145, 275, 275, 145]
                }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle 
                r="4" 
                fill="#00E5FF" 
                animate={{
                  cx: [275, 420, 565, 420, 275],
                  cy: [210, 160, 210, 260, 210]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
            </g>

            {/* LAYER 3: FOREGROUND FLOATING TELEMETRY, LABELS & INTERACTIVE NODES (translateZ: 30px) */}
            <g style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}>
              <text x="420" y="112" fill="#00FF9C" fontSize="9.5" fontFamily="monospace" textAnchor="middle" className="pointer-events-none tracking-widest font-bold opacity-90 select-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.85)]">SEC A: NORTH (91%)</text>
              <text x="625" y="214" fill={activeIncident && activeIncident.sector === 'Sector B' ? '#FF5A5A' : '#FFA726'} fontSize="9.5" fontFamily="monospace" textAnchor="middle" className="pointer-events-none tracking-widest font-bold select-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.85)]">
                SEC B: EAST {activeIncident && activeIncident.sector === 'Sector B' ? '(SURGE 98%)' : '(88%)'}
              </text>
              <text x="420" y="324" fill="#00FF9C" fontSize="9.5" fontFamily="monospace" textAnchor="middle" className="pointer-events-none tracking-widest font-bold opacity-90 select-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.85)]">SEC C: SOUTH (76%)</text>
              <text x="225" y="214" fill="#00E5FF" fontSize="9.5" fontFamily="monospace" textAnchor="middle" className="pointer-events-none tracking-widest font-bold opacity-90 select-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.85)]">SEC D: WEST (82%)</text>

              {/* Interactive Camera Node Buttons */}
              <g 
                className="cursor-pointer group" 
                onClick={(e) => { e.stopPropagation(); setActiveCCTV('CCTV_01_SEC_B'); }}
              >
                <circle cx="580" cy="140" r="14" fill="#05070D" stroke="#FFA726" strokeWidth="1.5" className="group-hover:fill-[#FFA726] group-hover:stroke-white transition-colors" />
                <path d="M 576,136 L 584,136 L 584,142 L 576,142 Z" fill="#FFA726" className="group-hover:fill-black" />
                <path d="M 584,137 L 588,134 L 588,144 L 584,141 Z" fill="#FFA726" className="group-hover:fill-black" />
                <circle cx="580" cy="140" r="20" fill="transparent" stroke="#FFA726" strokeWidth="1" className="animate-ping opacity-30" />
              </g>

              <g 
                className="cursor-pointer group" 
                onClick={(e) => { e.stopPropagation(); setActiveCCTV('CCTV_02_SEC_D'); }}
              >
                <circle cx="230" cy="170" r="14" fill="#05070D" stroke="#00E5FF" strokeWidth="1.5" className="group-hover:fill-[#00E5FF] group-hover:stroke-white transition-colors" />
                <path d="M 226,166 L 234,166 L 234,172 L 226,172 Z" fill="#00E5FF" className="group-hover:fill-black" />
                <path d="M 234,167 L 238,164 L 238,174 L 234,171 Z" fill="#00E5FF" className="group-hover:fill-black" />
              </g>

              <g 
                className="cursor-pointer group" 
                onClick={(e) => { e.stopPropagation(); setActiveCCTV('CCTV_03_SEC_A'); }}
              >
                <circle cx="390" cy="85" r="14" fill="#05070D" stroke="#00FF9C" strokeWidth="1.5" className="group-hover:fill-[#00FF9C] group-hover:stroke-white transition-colors" />
                <path d="M 386,81 L 394,81 L 394,87 L 386,87 Z" fill="#00FF9C" className="group-hover:fill-black" />
                <path d="M 394,82 L 398,79 L 398,89 L 394,86 Z" fill="#00FF9C" className="group-hover:fill-black" />
              </g>

              {/* Flashing Incident Pin */}
              {activeIncident && activeIncident.sector === 'Sector B' && (
                <g 
                  className="cursor-pointer"
                  onClick={(e) => { e.stopPropagation(); setSelectedSector('Sector B'); }}
                >
                  <motion.circle 
                    cx="580" 
                    cy="190" 
                    r="25" 
                    fill="none" 
                    stroke="#FF5A5A" 
                    strokeWidth="2"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0.1, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <circle cx="580" cy="190" r="15" fill="#FF5A5A" />
                  <path d="M 575,195 L 585,195 L 580,183 Z" fill="black" />
                  <rect x="579.5" y="186" width="1" height="4" fill="black" />
                  <circle cx="580" cy="192" r="1" fill="black" />
                </g>
              )}
            </g>
          </svg>
        </motion.div>
      </div>

      {/* 3. Sleek CCTV overlay window */}
      <AnimatePresence>
        {activeCCTV && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="absolute bottom-8 left-8 z-30 w-80 p-5 rounded-2xl bg-[#05070D]/95 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col gap-3"
          >
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-[10px] font-mono text-[#00E5FF] flex items-center gap-1.5 font-bold">
                <Camera className="w-4 h-4 animate-pulse text-[#FFA726]" />
                {activeCCTV} · FEED_STREAM
              </span>
              <button 
                onClick={() => setActiveCCTV(null)}
                className="text-[9px] text-white/40 hover:text-white font-mono cursor-pointer"
              >
                [DISCONNECT]
              </button>
            </div>
            
            <div className="relative h-36 rounded-lg bg-black/80 overflow-hidden flex items-center justify-center border border-white/10">
              <div className="absolute inset-0 bg-cover opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #00E5FF 8%, transparent 9%)', backgroundSize: '4px 4px' }} />
              
              {/* Camera sweep line */}
              <div className="absolute inset-x-0 h-[1.5px] bg-cyan-400/40 animate-[scanline_2s_infinite_linear]" />
              
              {activeCCTV === 'CCTV_01_SEC_B' ? (
                <div className="text-center z-10 px-4">
                  <div className="text-[10px] font-mono text-red-400 font-bold flex items-center justify-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 animate-bounce" />
                    CROWD CONGESTION AT GATE B
                  </div>
                  <p className="text-[9px] font-mono text-white/50 mt-1.5">
                    Turnstiles blocked: <span className="text-red-400 font-bold">142 fans/min</span>. Temp index high.
                  </p>
                </div>
              ) : activeCCTV === 'CCTV_02_SEC_D' ? (
                <div className="text-center z-10 px-4">
                  <div className="text-[10px] font-mono text-[#00E5FF] font-bold">
                    WEST METRO PLAZA INGRESS
                  </div>
                  <p className="text-[9px] font-mono text-white/50 mt-1.5">
                    Arriving trains nominal. Influx: 62 fans/min. Transit fluent.
                  </p>
                </div>
              ) : (
                <div className="text-center z-10 px-4">
                  <div className="text-[10px] font-mono text-[#00FF9C] font-bold">
                    NORTH PLAZA GATE A
                  </div>
                  <p className="text-[9px] font-mono text-white/50 mt-1.5">
                    Security turnstiles nominal. Dispatching overflow to Hub D.
                  </p>
                </div>
              )}
              
              <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/60 px-1.5 py-0.5 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                <span className="text-[8px] font-mono text-red-500 font-bold">LIVE REC</span>
              </div>
              <span className="absolute bottom-1.5 left-2 text-[8px] font-mono text-white/30">ISO 1600 · F2.8 · 1/120s · 60fps</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Glass-morphic Info cards at the bottom */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 relative z-20">
        {sectors.map((sec) => (
          <div 
            key={sec.id}
            className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
              selectedSector === sec.id 
                ? 'bg-white/[0.04] border-white/20 shadow-lg scale-[1.01]' 
                : 'bg-white/[0.005] border-white/[0.04] hover:border-white/10 hover:bg-white/[0.01]'
            }`}
            onClick={() => setSelectedSector(sec.id)}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-[9px] font-mono tracking-widest text-white/30 font-bold">{sec.id}</span>
              <span 
                className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/30" 
                style={{ color: sec.color }}
              >
                {sec.capacity}
              </span>
            </div>
            <div className="text-sm font-semibold text-white font-display mb-1 tracking-tight">{sec.name}</div>
            <div className="text-[10px] text-white/55 leading-relaxed font-sans line-clamp-1">{sec.description}</div>
            
            {sec.id === 'Sector B' && !activeIncident && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onTriggerIncident('Sector B', 'Crowd Surge');
                }}
                className="mt-3.5 w-full py-1.5 text-[9px] font-mono tracking-widest bg-[#FF5A5A]/10 border border-[#FF5A5A]/35 text-[#FF5A5A] hover:bg-[#FF5A5A] hover:text-black font-semibold rounded-lg transition-all duration-300 cursor-pointer shadow-[0_2px_8px_rgba(255,90,90,0.1)] hover:shadow-[0_2px_12px_rgba(255,90,90,0.3)]"
              >
                ⚡ TRIGGER SURGE SIM
              </button>
            )}
            
            {sec.id === 'Sector B' && activeIncident && (
              <div className="mt-3.5 text-[9px] font-mono text-[#FF5A5A] flex items-center gap-1.5 bg-[#FF5A5A]/5 border border-[#FF5A5A]/20 py-1.5 px-2 rounded-lg justify-center font-bold tracking-wider animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5" />
                COORDINATORS DEPLOYED
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 5. Expanded detailed overlay modal for selected Sector (Slide out Drawer) */}
      <AnimatePresence>
        {selectedSector && (
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className="absolute top-4 right-4 bottom-4 w-80 z-30 p-6 rounded-2xl bg-[#05070D]/95 border border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono tracking-wider text-[#00E5FF] font-bold">SECTOR INTEL PANEL</span>
                <button 
                  onClick={() => setSelectedSector(null)} 
                  className="text-xs text-white/40 hover:text-white font-mono cursor-pointer bg-white/5 px-2.5 py-1 rounded-lg transition-colors border border-white/5 hover:bg-white/10"
                >
                  CLOSE
                </button>
              </div>

              {(() => {
                const sec = sectors.find(s => s.id === selectedSector);
                if (!sec) return null;
                const isCrit = activeIncident && selectedSector === 'Sector B';
                return (
                  <div className="flex flex-col gap-6 text-left">
                    <div>
                      <h4 className="text-white font-display font-light text-2xl tracking-tight">{sec.name}</h4>
                      <p className="text-[10px] font-mono text-white/35 tracking-widest mt-1">{sec.id} · KEY POINT INDEX</p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5">
                      <div className="flex justify-between text-xs font-mono mb-2">
                        <span className="text-white/40">CROWD VOLUME</span>
                        <span className={isCrit ? 'text-[#FF5A5A] font-bold' : 'text-[#00FF9C] font-bold'}>{sec.capacity}</span>
                      </div>
                      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full rounded-full" 
                          style={{ 
                            backgroundColor: isCrit ? '#FF5A5A' : '#00FF9C',
                            width: sec.capacity
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: sec.capacity }}
                          transition={{ duration: 0.8 }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-3.5 text-xs font-sans">
                      <div className="flex justify-between border-b border-white/[0.03] pb-2">
                        <span className="text-white/45 font-light">Ground Sensor Mesh:</span>
                        <span className="text-white font-mono font-medium">1,420 Active</span>
                      </div>
                      <div className="flex justify-between border-b border-white/[0.03] pb-2">
                        <span className="text-white/45 font-light">Dispatched Staff:</span>
                        <span className="text-white font-mono font-medium">{isCrit ? '32 (Deployed)' : '12'}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/[0.03] pb-2">
                        <span className="text-white/45 font-light">Egress Risk Metric:</span>
                        <span className={isCrit ? 'text-[#FF5A5A] font-mono font-bold' : 'text-[#00FF9C] font-mono font-bold'}>{isCrit ? 'CRITICAL' : 'NOMINAL'}</span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span className="text-white/45 font-light">Transit Frequency:</span>
                        <span className="text-[#00E5FF] font-mono font-bold">14 trains/hour</span>
                      </div>
                    </div>

                    <p className="text-xs text-white/50 leading-relaxed font-light mt-4 italic bg-white/[0.01] p-4 rounded-xl border border-white/5">
                      "{sec.description}"
                    </p>
                  </div>
                );
              })()}
            </div>

            <div className="pt-4 border-t border-white/5 text-left">
              <span className="text-[8px] font-mono text-white/30 block mb-1">DATA REFRESH RATE: 100MS</span>
              <span className="text-[8px] font-mono text-white/40">SECURE TRACE INTEGRATION LOGGED</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
