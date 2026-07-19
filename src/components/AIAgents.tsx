import { useState, useEffect } from 'react';
import { Shield, Users, Radio, Bus, Sparkles, CheckCircle2 } from 'lucide-react';
import { useMouseSpotlight } from '../hooks/useMouseSpotlight';
import { DEFAULT_AGENTS, MITIGATING_AGENTS } from '../data/stadiumData';
import { AIAgent } from '../types';

interface AIAgentsProps {
  activeIncident: { sector: string; title: string; severity: string } | null;
}

export default function AIAgents({ activeIncident }: AIAgentsProps) {
  const [agents, setAgents] = useState<AIAgent[]>(DEFAULT_AGENTS);
  const { ref: cardRef, handleMouseMove } = useMouseSpotlight<HTMLDivElement>();

  useEffect(() => {
    if (activeIncident) {
      setAgents(MITIGATING_AGENTS);
    } else {
      setAgents(DEFAULT_AGENTS);
    }
  }, [activeIncident]);

  return (
    <section 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      aria-label="Cooperative Agent Swarm Status"
      className="w-full rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl p-6 flex flex-col gap-4 relative overflow-hidden group/agents transition-all duration-500 hover:border-white/[0.08]"
    >
      {/* Spotlight Hover Glow - High performance CSS variable spotlight */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/agents:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(168, 85, 247, 0.05), transparent 80%)`
        }}
      />

      <div className="flex justify-between items-center pb-2 border-b border-white/[0.04] relative z-10 text-left">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" aria-hidden="true" />
          <h4 id="swarm-status-title" className="font-display font-light text-white text-sm uppercase tracking-wider">Cooperative Agent Swarm</h4>
        </div>
        <span className="text-[9px] font-mono text-white/40 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-lg font-bold uppercase" aria-label="5 active agents">
          SWARM: 5
        </span>
      </div>

      {/* Agents status list - Semantic HTML and ARIA labels */}
      <ul className="flex flex-col gap-3 relative z-10" aria-labelledby="swarm-status-title">
        {agents.map((agent) => {
          let badgeColor = 'bg-white/5 text-white/50';
          let statusGlow = 'bg-white/20';
          let statusLabel = 'Idle';

          if (agent.status === 'processing') {
            badgeColor = 'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/15';
            statusGlow = 'bg-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.7)]';
            statusLabel = 'Analyzing';
          } else if (agent.status === 'deploying') {
            badgeColor = 'bg-[#00FF9C]/10 text-[#00FF9C] border border-[#00FF9C]/15';
            statusGlow = 'bg-[#00FF9C] shadow-[0_0_8px_rgba(0,255,156,0.7)]';
            statusLabel = 'Deploying';
          } else if (agent.status === 'warning') {
            badgeColor = 'bg-[#FFA726]/10 text-[#FFA726] border border-[#FFA726]/15';
            statusGlow = 'bg-[#FFA726] shadow-[0_0_8px_rgba(255,167,38,0.7)]';
            statusLabel = 'Relocating';
          }

          return (
            <li 
              key={agent.id}
              className="p-3.5 rounded-xl bg-white/[0.005] hover:bg-white/[0.015] border border-white/[0.03] flex items-center justify-between gap-3 transition-all duration-300 hover:border-white/10 text-left"
            >
              <div className="flex items-center gap-3">
                {/* Agent Role Specific Icon */}
                <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5 shrink-0" aria-hidden="true">
                  {agent.role === 'Supervisor' && <CheckCircle2 className="w-4 h-4 text-[#00FF9C]" />}
                  {agent.role === 'Crowd' && <Users className="w-4 h-4 text-[#00E5FF]" />}
                  {agent.role === 'Security' && <Shield className="w-4 h-4 text-[#FFA726]" />}
                  {agent.role === 'Transport' && <Bus className="w-4 h-4 text-[#00E5FF]" />}
                  {agent.role === 'Accessibility' && <Radio className="w-4 h-4 text-[#00FF9C]" />}
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-white font-display tracking-tight">{agent.name}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono uppercase ${badgeColor} font-bold`}>
                      {agent.role}
                    </span>
                  </div>
                  <p className="text-[10px] text-white/50 mt-1 font-light leading-tight">
                    {agent.task}
                  </p>
                </div>
              </div>

              {/* Status and confidence indicators */}
              <div className="flex flex-col items-end shrink-0" aria-label={`Status: ${statusLabel}, confidence: ${agent.confidence}%`}>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${statusGlow}`} aria-hidden="true" />
                  <span className="text-[10px] font-mono text-white/80 uppercase font-semibold">{statusLabel}</span>
                </div>
                <span className="text-[9px] font-mono text-white/35">
                  Confidence: <span className="text-[#00FF9C] font-bold">{agent.confidence}%</span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
