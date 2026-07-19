import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GitBranch } from 'lucide-react';
import { useMouseSpotlight } from '../hooks/useMouseSpotlight';

interface DecisionTraceProps {
  activeIncident: { sector: string; title: string; severity: string } | null;
}

export default function DecisionTrace({ activeIncident }: DecisionTraceProps) {
  const [traceState, setTraceState] = useState<'idle' | 'analyzing' | 'recommending' | 'approving' | 'executing' | 'solved'>('idle');
  const { ref: cardRef, handleMouseMove } = useMouseSpotlight<HTMLDivElement>();

  useEffect(() => {
    if (activeIncident) {
      setTraceState('analyzing');
      const timer1 = setTimeout(() => setTraceState('recommending'), 4000);
      const timer2 = setTimeout(() => setTraceState('approving'), 8000);
      const timer3 = setTimeout(() => setTraceState('executing'), 12000);
      const timer4 = setTimeout(() => setTraceState('solved'), 16000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    } else {
      // In nominal mode, let's run a continuous background flow optimization simulation
      setTraceState('analyzing');
      const interval = setInterval(() => {
        setTraceState(prev => {
          if (prev === 'analyzing') return 'recommending';
          if (prev === 'recommending') return 'approving';
          if (prev === 'approving') return 'executing';
          if (prev === 'executing') return 'solved';
          return 'analyzing';
        });
      }, 3500);

      return () => clearInterval(interval);
    }
  }, [activeIncident]);

  const isNodeActive = (nodeId: string) => {
    switch (nodeId) {
      case 'crowd':
        return ['analyzing', 'recommending', 'approving', 'executing', 'solved'].includes(traceState);
      case 'transport':
      case 'security':
        return ['recommending', 'approving', 'executing', 'solved'].includes(traceState);
      case 'supervisor':
        return ['approving', 'executing', 'solved'].includes(traceState);
      case 'action':
        return ['executing', 'solved'].includes(traceState);
      case 'outcome':
        return traceState === 'solved';
      default:
        return false;
    }
  };

  const nodeColor = (nodeId: string) => {
    if (!isNodeActive(nodeId)) return 'rgba(255, 255, 255, 0.08)';
    
    // Solved nominal/incident states
    if (traceState === 'solved') return '#00FF9C';
    
    if (activeIncident) {
      // Critical Incident Flow Colors (Action/Alert focus)
      if (nodeId === 'crowd' && traceState === 'analyzing') return '#FF5A5A';
      if ((nodeId === 'transport' || nodeId === 'security') && traceState === 'recommending') return '#FFA726';
      if (nodeId === 'supervisor' && traceState === 'approving') return '#00E5FF';
      if (nodeId === 'action' && traceState === 'executing') return '#00E5FF';
    } else {
      // Routine Overwatch Flow Colors (Calm cyan/emerald focus)
      if (nodeId === 'crowd' && traceState === 'analyzing') return '#00E5FF';
      if ((nodeId === 'transport' || nodeId === 'security') && traceState === 'recommending') return '#00FF9C';
      if (nodeId === 'supervisor' && traceState === 'approving') return '#00E5FF';
      if (nodeId === 'action' && traceState === 'executing') return '#00FF9C';
    }
    
    return '#00FF9C';
  };

  return (
    <section 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      aria-label="Reasoning Trace Graph Flow"
      className="w-full rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl p-6 flex flex-col justify-between h-[250px] relative overflow-hidden group/trace transition-all duration-500 hover:border-white/[0.08]"
    >
      {/* Spotlight Hover Glow - High performance CSS variables */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/trace:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(0, 229, 255, 0.05), transparent 80%)`
        }}
      />

      {/* Header Info */}
      <div className="flex justify-between items-center pb-2 border-b border-white/[0.04] relative z-10 text-left">
        <div className="flex items-center gap-2">
          <GitBranch className={`w-4 h-4 ${activeIncident ? 'text-red-400 animate-pulse' : 'text-[#00E5FF]'}`} aria-hidden="true" />
          <div>
            <h4 id="trace-graph-title" className="font-display font-light text-white text-sm uppercase tracking-wider">
              Reasoning Trace Graph
            </h4>
            <p className="text-[7.5px] font-mono uppercase text-white/30 tracking-widest mt-0.5">
              {activeIncident ? '🚨 COGNITIVE EMERGENCY SWARM RESPONSE' : '⚡ AUTONOMOUS OVERWATCH FLOW ENGINE'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[8px] font-mono uppercase bg-white/5 px-2.5 py-1 rounded-lg border border-white/10 text-white/60 tracking-wider animate-pulse" aria-live="polite">
            STAGE: <span className={`${activeIncident ? 'text-red-400' : 'text-[#00E5FF]'} font-bold`}>{traceState.toUpperCase()}</span>
          </span>
        </div>
      </div>

      {/* Interactive Custom SVG Node Map Canvas */}
      <div className="flex-1 flex items-center justify-center relative mt-2 z-10" aria-label={`Current reasoning path state: ${traceState}`}>
        <svg 
          viewBox="0 0 640 140" 
          className="w-full h-auto max-w-[580px] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* CONNECTOR PATHS */}
          <path 
            id="path-crowd-transport"
            d="M 60,70 C 130,70 130,30 200,30" 
            fill="none" 
            stroke={isNodeActive('transport') ? (activeIncident ? '#FF5A5A' : '#00E5FF') : 'rgba(255,255,255,0.03)'} 
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          {isNodeActive('transport') && traceState !== 'solved' && (
            <circle r="3" fill={activeIncident ? '#FF5A5A' : '#00E5FF'}>
              <animateMotion dur="2.5s" repeatCount="indefinite" path="M 60,70 C 130,70 130,30 200,30" />
            </circle>
          )}

          <path 
            id="path-crowd-security"
            d="M 60,70 C 130,70 130,110 200,110" 
            fill="none" 
            stroke={isNodeActive('security') ? (activeIncident ? '#FF5A5A' : '#00FF9C') : 'rgba(255,255,255,0.03)'} 
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          {isNodeActive('security') && traceState !== 'solved' && (
            <circle r="3" fill={activeIncident ? '#FF5A5A' : '#00FF9C'}>
              <animateMotion dur="2.5s" repeatCount="indefinite" path="M 60,70 C 130,70 130,110 200,110" />
            </circle>
          )}

          <path 
            id="path-transport-supervisor"
            d="M 200,30 C 270,30 270,70 340,70" 
            fill="none" 
            stroke={isNodeActive('supervisor') ? '#00E5FF' : 'rgba(255,255,255,0.03)'} 
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          {isNodeActive('supervisor') && traceState !== 'solved' && (
            <circle r="3" fill="#00E5FF">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 200,30 C 270,30 270,70 340,70" />
            </circle>
          )}

          <path 
            id="path-security-supervisor"
            d="M 200,110 C 270,110 270,70 340,70" 
            fill="none" 
            stroke={isNodeActive('supervisor') ? '#00E5FF' : 'rgba(255,255,255,0.03)'} 
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          {isNodeActive('supervisor') && traceState !== 'solved' && (
            <circle r="3" fill="#00E5FF">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 200,110 C 270,110 270,70 340,70" />
            </circle>
          )}

          <path 
            id="path-supervisor-action"
            d="M 340,70 L 480,70" 
            fill="none"
            stroke={isNodeActive('action') ? '#00E5FF' : 'rgba(255,255,255,0.03)'} 
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          {isNodeActive('action') && traceState !== 'solved' && (
            <circle r="3" fill="#00E5FF">
              <animateMotion dur="1.5s" repeatCount="indefinite" path="M 340,70 L 480,70" />
            </circle>
          )}

          <path 
            id="path-action-outcome"
            d="M 480,70 L 580,70" 
            fill="none"
            stroke={isNodeActive('outcome') ? '#00FF9C' : 'rgba(255,255,255,0.03)'} 
            strokeWidth="1.5"
            className="transition-all duration-500"
          />
          {isNodeActive('outcome') && traceState === 'solved' && (
            <circle r="3" fill="#00FF9C">
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M 480,70 L 580,70" />
            </circle>
          )}

          {/* NODES WITH DYNAMIC GLOW COLORS */}
          <g className="cursor-help">
            {/* Node 1: Sensor Influx Input */}
            <circle cx="60" cy="70" r="14" fill="#0c111e" stroke={nodeColor('crowd')} strokeWidth="2" filter="url(#nodeGlow)" className="transition-all duration-500" />
            <text x="60" y="74" fill={isNodeActive('crowd') ? '#fff' : '#4b5563'} fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">IN</text>
            <text x="60" y="96" fill="#9ca3af" fontSize="8" textAnchor="middle" fontFamily="sans-serif">{activeIncident ? 'Crowd Surge' : 'Sensor Influx'}</text>

            {/* Node 2A: Shuttle rerouting agent */}
            <circle cx="200" cy="30" r="12" fill="#0c111e" stroke={nodeColor('transport')} strokeWidth="2" filter="url(#nodeGlow)" className="transition-all duration-500" />
            <text x="200" y="33" fill={isNodeActive('transport') ? '#fff' : '#4b5563'} fontSize="8" textAnchor="middle" fontFamily="monospace">TR</text>
            <text x="200" y="52" fill="#9ca3af" fontSize="8" textAnchor="middle" fontFamily="sans-serif">{activeIncident ? 'Bus Plan' : 'Transit Flow'}</text>

            {/* Node 2B: Security agent */}
            <circle cx="200" cy="110" r="12" fill="#0c111e" stroke={nodeColor('security')} strokeWidth="2" filter="url(#nodeGlow)" className="transition-all duration-500" />
            <text x="200" y="113" fill={isNodeActive('security') ? '#fff' : '#4b5563'} fontSize="8" textAnchor="middle" fontFamily="monospace">SE</text>
            <text x="200" y="131" fill="#9ca3af" fontSize="8" textAnchor="middle" fontFamily="sans-serif">{activeIncident ? 'Safety Dispatch' : 'Gate Sensors'}</text>

            {/* Node 3: Supervisor Co-reasoning */}
            <circle cx="340" cy="70" r="14" fill="#0c111e" stroke={nodeColor('supervisor')} strokeWidth="2" filter="url(#nodeGlow)" className="transition-all duration-500" />
            <text x="340" y="73" fill={isNodeActive('supervisor') ? '#fff' : '#4b5563'} fontSize="8" textAnchor="middle" fontFamily="monospace">SV</text>
            <text x="340" y="96" fill="#9ca3af" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Supervisor AI</text>

            {/* Node 4: Autonomous action */}
            <circle cx="480" cy="70" r="12" fill="#0c111e" stroke={nodeColor('action')} strokeWidth="2" filter="url(#nodeGlow)" className="transition-all duration-500" />
            <text x="480" y="73" fill={isNodeActive('action') ? '#fff' : '#4b5563'} fontSize="8" textAnchor="middle" fontFamily="monospace">AC</text>
            <text x="480" y="94" fill="#9ca3af" fontSize="8" textAnchor="middle" fontFamily="sans-serif">{activeIncident ? 'Action Reroute' : 'Flow Tuning'}</text>

            {/* Node 5: Target outcome */}
            <circle cx="580" cy="70" r="14" fill="#0c111e" stroke={nodeColor('outcome')} strokeWidth="2" filter="url(#nodeGlow)" className="transition-all duration-500" />
            <text x="580" y="73" fill={isNodeActive('outcome') ? '#00FF9C' : '#4b5563'} fontSize="8" textAnchor="middle" fontFamily="monospace">OK</text>
            <text x="580" y="96" fill="#9ca3af" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Stabilized</text>
          </g>
        </svg>
      </div>

      <div className="text-[9px] font-mono text-white/30 uppercase border-t border-white/[0.04] pt-2 flex justify-between relative z-10 tracking-widest" aria-hidden="true">
        <span>INTER-AGENT NEURAL MAP</span>
        <span>LATENCY: 14MS</span>
      </div>
    </section>
  );
}
