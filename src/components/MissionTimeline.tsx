import { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Zap, Clock } from 'lucide-react';

interface TimelineItem {
  time: string;
  title: string;
  desc: string;
  status: 'pending' | 'active' | 'success' | 'alert';
}

interface MissionTimelineProps {
  activeIncident: { sector: string; title: string; severity: string } | null;
}

const PRE_MATCH_TIMELINE: TimelineItem[] = [
  { time: '11:00', title: 'Stadium Outer Gates Open', desc: 'Secure security perimeters deployed. Initial traffic normal.', status: 'success' },
  { time: '12:15', title: 'Team Transport Bus Arrivals', desc: 'FIFA team escorts docked at West transit hubs safely.', status: 'success' },
  { time: '13:00', title: 'Main Seating Turnstiles Open', desc: 'Spectator entry streams activated. Flow at 240 arrivals/min.', status: 'success' },
  { time: '13:30', title: 'Pre-Match Voluntaries Stationed', desc: 'All 340 volunteer support cells deployed to respective sectors.', status: 'success' },
  { time: '13:55', title: 'Autonomous Air Quality Check', desc: 'Sensors report optimal pitch temp, humidity & oxygen levels.', status: 'success' },
];

const MITIGATION_TIMELINE: TimelineItem[] = [
  { time: '14:01', title: 'Gate B Crowd Surge Detected', desc: 'Thermal arrays record surge density above limit. Turnstiles red.', status: 'alert' },
  { time: '14:02', title: 'Transport Inbound Rerouting', desc: 'Buses redirected to auxiliary Gate C perimeters.', status: 'active' },
  { time: '14:03', title: 'Supervisor Level Approved', desc: 'Command protocol approved. AI dispatches authorized.', status: 'pending' },
  { time: '14:04', title: 'Volunteers Dispatched', desc: 'Sector C stewards relocated to Sector B to balance crowds.', status: 'pending' },
  { time: '14:06', title: 'Congestion Resolved', desc: 'Traffic flow return to safe steady state. Efficiency: +75%.', status: 'pending' }
];

export default function MissionTimeline({ activeIncident }: MissionTimelineProps) {
  const [items, setItems] = useState<TimelineItem[]>(PRE_MATCH_TIMELINE);
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  useEffect(() => {
    if (activeIncident) {
      setItems(MITIGATION_TIMELINE);
      
      const timer1 = setTimeout(() => {
        setItems(prev => prev.map((item, i) => i === 1 ? { ...item, status: 'success' } : i === 2 ? { ...item, status: 'active' } : item));
      }, 5000);

      const timer2 = setTimeout(() => {
        setItems(prev => prev.map((item, i) => i === 2 ? { ...item, status: 'success' } : i === 3 ? { ...item, status: 'active' } : item));
      }, 9000);

      const timer3 = setTimeout(() => {
        setItems(prev => prev.map((item, i) => i === 3 ? { ...item, status: 'success' } : i === 4 ? { ...item, status: 'active' } : item));
      }, 13000);

      const timer4 = setTimeout(() => {
        setItems(prev => prev.map((item, i) => i === 4 ? { ...item, status: 'success' } : item));
      }, 17000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
      };
    } else {
      setItems(PRE_MATCH_TIMELINE);
    }
  }, [activeIncident]);

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="w-full rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl p-6 flex flex-col justify-between h-[450px] relative overflow-hidden group/timeline transition-all duration-500 hover:border-white/[0.08]"
    >
      {/* Spotlight Hover Glow */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/timeline:opacity-100"
        style={{
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgba(0, 255, 156, 0.05), transparent 80%)`
        }}
      />

      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-white/[0.04] mb-4 relative z-10 text-left">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#00FF9C]" />
          <h4 className="font-display font-light text-white text-sm uppercase tracking-wider">Mission Timeline</h4>
        </div>
        <span className="text-[8px] font-mono tracking-widest text-[#00FF9C] uppercase font-bold bg-[#00FF9C]/10 border border-[#00FF9C]/20 px-2.5 py-0.5 rounded-lg">
          {activeIncident ? 'CRITICAL DISPATCH' : 'SCHEDULE OK'}
        </span>
      </div>

      {/* Timeline Stream */}
      <div className="flex-1 overflow-y-auto pr-1 flex flex-col relative pl-4 border-l border-white/[0.04] ml-2 gap-4 relative z-10 scrollbar-thin text-left">
        {items.map((item, index) => {
          let dotColor = 'bg-gray-800 border-gray-600';
          let textColor = 'text-white/50';
          let borderGlow = '';

          if (item.status === 'success') {
            dotColor = 'bg-[#00FF9C] border-[#00FF9C]';
            textColor = 'text-white/80';
            borderGlow = 'shadow-[0_0_10px_rgba(0,255,156,0.5)]';
          } else if (item.status === 'active') {
            dotColor = 'bg-[#00E5FF] border-[#00E5FF] animate-pulse';
            textColor = 'text-white font-medium';
            borderGlow = 'shadow-[0_0_12px_rgba(0,229,255,0.7)] ring-2 ring-cyan-400/20';
          } else if (item.status === 'alert') {
            dotColor = 'bg-[#FF5A5A] border-[#FF5A5A]';
            textColor = 'text-red-400 font-semibold';
            borderGlow = 'shadow-[0_0_12px_rgba(255,90,90,0.7)]';
          }

          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="relative pl-6 pb-1.5 group/item text-left"
            >
              {/* Timeline Bullet Point */}
              <div className={`absolute left-[-22px] top-1.5 w-2.5 h-2.5 rounded-full border ${dotColor} ${borderGlow} transition-all duration-300 z-10`} />
              
              <div className="flex justify-between items-baseline mb-1">
                <span className={`text-[9px] font-mono tracking-wider font-semibold ${textColor} flex items-center gap-1`}>
                  <Clock className="w-3 h-3 text-white/30" />
                  {item.time}
                </span>
                {item.status === 'active' && (
                  <span className="text-[7.5px] font-mono uppercase bg-[#00E5FF]/10 text-[#00E5FF] px-1 py-0.5 rounded animate-pulse font-bold tracking-widest">
                    DISPATCHING
                  </span>
                )}
              </div>
              <h5 className={`text-xs font-display font-medium tracking-tight transition-colors duration-300 ${textColor}`}>
                {item.title}
              </h5>
              <p className="text-[10px] text-white/40 font-light mt-1 leading-relaxed group-hover/item:text-white/60 transition-colors">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-3 pt-3 border-t border-white/[0.04] flex items-center justify-between text-[9px] font-mono text-white/30 relative z-10 uppercase tracking-widest">
        <span>STAMPS: SYNCED</span>
        <span>VER_ID: 1.4.A</span>
      </div>
    </div>
  );
}
