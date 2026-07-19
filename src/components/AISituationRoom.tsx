import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal, Sparkles, Activity } from 'lucide-react';
import { useMouseSpotlight } from '../hooks/useMouseSpotlight';
import { DEFAULT_LOGS, INCIDENT_LOGS_TEMPLATE, LogMessage } from '../data/stadiumData';

interface AISituationRoomProps {
  activeIncident: { sector: string; title: string; severity: string } | null;
}

export default function AISituationRoom({ activeIncident }: AISituationRoomProps) {
  const [logs, setLogs] = useState<LogMessage[]>(DEFAULT_LOGS);
  const containerEndRef = useRef<HTMLDivElement>(null);
  const logIndexRef = useRef(0);
  const { ref: cardRef, handleMouseMove } = useMouseSpotlight<HTMLDivElement>();

  useEffect(() => {
    containerEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    if (activeIncident) {
      setLogs(DEFAULT_LOGS);
      logIndexRef.current = 0;

      const interval = setInterval(() => {
        if (logIndexRef.current < INCIDENT_LOGS_TEMPLATE.length) {
          const nextLog = INCIDENT_LOGS_TEMPLATE[logIndexRef.current];
          setLogs(prev => [...prev, nextLog]);
          logIndexRef.current += 1;
        } else {
          clearInterval(interval);
        }
      }, 3500);

      return () => clearInterval(interval);
    } else {
      setLogs(DEFAULT_LOGS);
    }
  }, [activeIncident]);

  return (
    <section 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      aria-label="AI Agent Operations Logs"
      className="w-full rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl p-6 flex flex-col justify-between h-[410px] relative overflow-hidden group/room transition-all duration-500 hover:border-white/[0.08]"
    >
      {/* Spotlight Hover Glow - High performance CSS variables */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/room:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(168, 85, 247, 0.05), transparent 80%)`
        }}
      />

      {/* Top Console Bar */}
      <div className="flex justify-between items-center pb-3 border-b border-white/[0.04] mb-4 relative z-10 text-left">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-purple-400" aria-hidden="true" />
          <h4 id="situation-room-title" className="font-display font-light text-white text-sm uppercase tracking-wider">AI Situation Room</h4>
        </div>
        <div className="flex items-center gap-1.5 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-lg" aria-hidden="true">
          <Sparkles className="w-3 h-3 text-purple-400 animate-pulse" />
          <span className="text-[8px] font-mono tracking-widest text-purple-400 uppercase font-bold">
            GEMINI CORE v4
          </span>
        </div>
      </div>

      {/* Terminal Logs Output - Semantically semantic ul/li list with ARIA live region */}
      <div 
        className="flex-1 overflow-y-auto pr-1 relative z-10 scrollbar-thin"
        aria-live="polite"
        aria-relevant="additions"
        aria-labelledby="situation-room-title"
      >
        <ul className="flex flex-col gap-2.5 font-mono text-xs">
          {logs.map((log, index) => {
            let textClass = 'text-white/70';
            let senderBg = 'bg-white/5 text-white/50';

            if (log.type === 'system') {
              textClass = 'text-cyan-200';
              senderBg = 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/15';
            } else if (log.type === 'warning') {
              textClass = 'text-red-400 font-medium';
              senderBg = 'bg-red-500/15 text-red-400 border border-red-500/20';
            } else if (log.type === 'success') {
              textClass = 'text-emerald-400';
              senderBg = 'bg-emerald-500/15 text-[#00FF9C] border border-[#00FF9C]/20';
            } else if (log.type === 'agent') {
              textClass = 'text-purple-300';
              senderBg = 'bg-purple-500/15 text-purple-300 border border-purple-500/15';
            }

            return (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex items-start gap-2.5 p-2 rounded-xl bg-white/[0.005] border border-transparent hover:border-white/[0.03] hover:bg-white/[0.015] transition-all duration-300 text-left"
              >
                <time className="text-[9px] text-white/20 select-none pt-0.5" dateTime={log.time}>{log.time}</time>
                <span className={`px-2 py-0.5 rounded-md text-[8px] font-bold tracking-widest uppercase shrink-0 ${senderBg}`}>
                  {log.sender}
                </span>
                <p className={`leading-relaxed break-words text-[11px] ${textClass}`}>
                  {log.text}
                </p>
              </motion.li>
            );
          })}
          <li ref={containerEndRef} className="list-none" />
        </ul>
      </div>

      {/* Terminal Input Bar (Simulation info) */}
      <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[9px] font-mono text-white/30 relative z-10 uppercase tracking-widest">
        <div className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-purple-400 animate-pulse" aria-hidden="true" />
          <span>STAD_SENTINEL_STREAM: LOGGED</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" aria-hidden="true" />
          <span>AUTONOMOUS OVERWATCH</span>
        </div>
      </div>
    </section>
  );
}
