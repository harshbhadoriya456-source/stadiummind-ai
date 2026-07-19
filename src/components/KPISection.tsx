import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Users, DollarSign, AlertTriangle, TrendingUp, Sparkles } from 'lucide-react';
import { useMouseSpotlight } from '../hooks/useMouseSpotlight';

interface KPISectionProps {
  activeIncident: { sector: string; title: string; severity: string } | null;
}

interface KPICardProps {
  title: string;
  value: string;
  icon: ReactNode;
  trend: string;
  trendIcon: ReactNode;
  sparklinePoints: number[];
  sparklineColor: string;
  accentClass: string;
  pulseEnd?: boolean;
}

function KPICard({ title, value, icon, trend, trendIcon, sparklinePoints, sparklineColor, accentClass, pulseEnd }: KPICardProps) {
  const { ref: cardRef, handleMouseMove } = useMouseSpotlight<HTMLDivElement>();

  return (
    <article 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      aria-labelledby={`kpi-title-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className="p-6 rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl flex flex-col justify-between h-[160px] relative overflow-hidden group/kpi transition-all duration-500 hover:border-white/[0.08]"
    >
      {/* Spotlight Hover Glow - High performance CSS variables */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/kpi:opacity-100"
        style={{
          background: `radial-gradient(200px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${sparklineColor}12, transparent 80%)`
        }}
      />

      <div className="flex justify-between items-start relative z-10">
        <div className="text-left">
          <span 
            id={`kpi-title-${title.toLowerCase().replace(/\s+/g, '-')}`} 
            className="text-[9px] font-mono tracking-wider text-white/40 block mb-1 font-semibold uppercase"
          >
            {title}
          </span>
          <span className="font-display font-medium text-3xl text-white tracking-tight tabular-nums" aria-live="polite">
            {value}
          </span>
        </div>
        <div className={`p-2 rounded-lg bg-white/[0.02] border border-white/5 ${accentClass}`} aria-hidden="true">
          {icon}
        </div>
      </div>

      {/* Dynamic Sparkline SVG */}
      <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/[0.04] relative z-10">
        <div className="flex items-center gap-1.5 text-left" aria-label={`Trend: ${trend}`}>
          <div aria-hidden="true">{trendIcon}</div>
          <span className="text-[10px] font-mono tracking-wide text-white/60">{trend}</span>
        </div>
        
        <svg className="w-20 h-6 overflow-visible" viewBox="0 0 100 30" aria-hidden="true">
          <polyline
            fill="none"
            stroke={sparklineColor}
            strokeWidth="1.2"
            points={sparklinePoints.map((val, index) => `${(index / 8) * 100},${30 - (val / 100) * 23}`).join(' ')}
          />
          {pulseEnd && (
            <circle cx="100" cy={30 - (sparklinePoints[sparklinePoints.length - 1] / 100) * 23} r="1.5" fill={sparklineColor} className="animate-ping" />
          )}
        </svg>
      </div>
    </article>
  );
}

export default function KPISection({ activeIncident }: KPISectionProps) {
  const pointsAttendance = [30, 45, 38, 55, 62, 70, 85, 92, 94];
  const pointsRevenue = [40, 48, 52, 60, 68, 72, 85, 90, 96];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
      {/* KPI 1: Attendance */}
      <KPICard 
        title="TOTAL ATTENDANCE"
        value="82,450"
        icon={<Users className="w-4 h-4 text-[#00E5FF]" />}
        trend="+4.2% vs target"
        trendIcon={<TrendingUp className="w-3.5 h-3.5 text-[#00FF9C]" />}
        sparklinePoints={pointsAttendance}
        sparklineColor="#00E5FF"
        accentClass="text-[#00E5FF]"
        pulseEnd={true}
      />

      {/* KPI 2: Live Revenue */}
      <KPICard 
        title="LIVE CONCESSIONS & RETAIL"
        value="$2.48M"
        icon={<DollarSign className="w-4 h-4 text-[#00FF9C]" />}
        trend="Cap reached 92%"
        trendIcon={<Sparkles className="w-3.5 h-3.5 text-[#00FF9C]" />}
        sparklinePoints={pointsRevenue}
        sparklineColor="#00FF9C"
        accentClass="text-[#00FF9C]"
      />

      {/* KPI 3: Active Alerts (Dynamic state) */}
      <div className="relative">
        <KPICard 
          title="ACTIVE SYSTEM ALERTS"
          value={activeIncident ? "01" : "00"}
          icon={<AlertTriangle className={`w-4 h-4 ${activeIncident ? 'text-[#FF5A5A] animate-pulse' : 'text-white/45'}`} />}
          trend={activeIncident ? "CRITICAL: SEC_B Surge" : "Status: Nominal OK"}
          trendIcon={<span className={`w-1.5 h-1.5 rounded-full ${activeIncident ? 'bg-[#FF5A5A] animate-pulse' : 'bg-[#00FF9C]'}`} />}
          sparklinePoints={activeIncident ? [10, 80, 20, 90, 30, 95, 40, 100, 98] : [10, 10, 12, 10, 11, 10, 11, 10, 10]}
          sparklineColor={activeIncident ? "#FF5A5A" : "#00FF9C"}
          accentClass={activeIncident ? "text-[#FF5A5A] border-[#FF5A5A]/30 bg-[#FF5A5A]/10" : "text-white/45"}
        />
        {activeIncident && (
          <div className="absolute inset-0 border border-[#FF5A5A]/15 rounded-2xl pointer-events-none animate-pulse animate-duration-1000" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
