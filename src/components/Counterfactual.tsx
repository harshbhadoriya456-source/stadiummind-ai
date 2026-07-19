import { motion } from 'motion/react';
import { ShieldCheck, AlertOctagon, TrendingDown, Clock } from 'lucide-react';
import { useMouseSpotlight } from '../hooks/useMouseSpotlight';

export default function Counterfactual() {
  const { ref: cardRef, handleMouseMove } = useMouseSpotlight<HTMLDivElement>();

  return (
    <section 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      aria-label="Mitigation Simulation Sandbox"
      className="w-full rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl p-6 flex flex-col justify-between h-[250px] relative overflow-hidden group/counter transition-all duration-500 hover:border-white/[0.08]"
    >
      {/* Spotlight Hover Glow - High performance CSS variables */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/counter:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(0, 255, 156, 0.05), transparent 80%)`
        }}
      />

      <div className="flex justify-between items-center pb-2 border-b border-white/[0.04] relative z-10 text-left">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#00FF9C]" aria-hidden="true" />
          <h4 id="counterfactual-title" className="font-display font-light text-white text-sm uppercase tracking-wider">Mitigation Counterfactual</h4>
        </div>
        <span className="text-[8px] font-mono tracking-widest text-[#00FF9C] uppercase font-bold bg-[#00FF9C]/10 border border-[#00FF9C]/20 px-2.5 py-0.5 rounded-lg" aria-hidden="true">
          REAL-TIME SIM
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-4 py-2 relative z-10 text-left" aria-labelledby="counterfactual-title">
        {/* Metric Comparison Slider/Bars */}
        <div className="space-y-3">
          {/* Without AI */}
          <div>
            <div className="flex justify-between text-[10px] font-mono mb-1.5" aria-label="Without Cooperative AI: 87% Congestion">
              <span className="text-white/45 flex items-center gap-1.5 uppercase font-medium">
                <AlertOctagon className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                WITHOUT COOPERATIVE AI
              </span>
              <span className="text-red-400 font-bold">87% CONGESTION</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden" aria-hidden="true">
              <motion.div 
                className="h-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: '87%' }}
                transition={{ duration: 1.2, delay: 0.1 }}
              />
            </div>
          </div>

          {/* With AI */}
          <div>
            <div className="flex justify-between text-[10px] font-mono mb-1.5" aria-label="With StadiumMind Co-Agents: 12% Congestion">
              <span className="text-[#00FF9C] flex items-center gap-1.5 font-bold uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00FF9C]" aria-hidden="true" />
                WITH STADIUMMIND CO-AGENTS
              </span>
              <span className="text-[#00FF9C] font-bold">12% CONGESTION</span>
            </div>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden" aria-hidden="true">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#00FF9C] to-[#00E5FF] shadow-[0_0_8px_rgba(0,255,156,0.3)]"
                initial={{ width: 0 }}
                animate={{ width: '12%' }}
                transition={{ duration: 1.2, delay: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* Results Badge Grid */}
        <div className="grid grid-cols-2 gap-4 pt-1">
          <div className="p-3 rounded-xl bg-[#00FF9C]/5 border border-[#00FF9C]/10 flex items-center gap-2.5" aria-label="Bottleneck reduction: 75% Decrease">
            <TrendingDown className="w-4 h-4 text-[#00FF9C]" aria-hidden="true" />
            <div>
              <span className="text-[8px] font-mono text-white/30 block tracking-wider font-bold uppercase">BOTTLE-NECK REDUCTION</span>
              <span className="text-[#00FF9C] font-display font-semibold text-sm tracking-tight">75% Decrease</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#00E5FF]/5 border border-[#00E5FF]/10 flex items-center gap-2.5" aria-label="Mitigation speedup: 8 minutes saved">
            <Clock className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
            <div>
              <span className="text-[8px] font-mono text-white/30 block tracking-wider font-bold uppercase">MITIGATION SPEEDUP</span>
              <span className="text-[#00E5FF] font-display font-semibold text-sm tracking-tight">8 min saved</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-[9px] font-mono text-white/30 uppercase border-t border-white/[0.04] pt-2 flex justify-between relative z-10 tracking-widest" aria-hidden="true">
        <span>SOURCE: FIFA SIM MODEL</span>
        <span>PEAK FLOW COGNITION</span>
      </div>
    </section>
  );
}
