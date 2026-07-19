import { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, ArrowLeft } from 'lucide-react';

// Hooks
import { useClock } from './hooks/useClock';

// Subcomponents
import AmbientBackground from './components/AmbientBackground';
import LandingPage from './components/LandingPage';
import DigitalTwin from './components/DigitalTwin';
import AISituationRoom from './components/AISituationRoom';
import AIAgents from './components/AIAgents';
import KPISection from './components/KPISection';
import Counterfactual from './components/Counterfactual';
import DecisionTrace from './components/DecisionTrace';
import MissionTimeline from './components/MissionTimeline';

// Lazy load heavy components for high performance metrics
const FanExperience = lazy(() => import('./components/FanExperience'));
const VolunteerDashboard = lazy(() => import('./components/VolunteerDashboard'));

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'command' | 'fan' | 'volunteer'>('landing');
  const [activeIncident, setActiveIncident] = useState<{ sector: string; title: string; severity: string } | null>(null);
  const timeStr = useClock();

  const handleTriggerIncident = () => {
    setActiveIncident({
      sector: 'Sector B Gate 3',
      title: 'CROWD SURGE & FLOW RESTRICTION',
      severity: 'CRITICAL'
    });
  };

  const handleClearIncident = () => {
    setActiveIncident(null);
  };

  return (
    <div className="relative min-h-screen bg-[#05070D] text-white selection:bg-[#00E5FF]/20 overflow-x-hidden">
      
      {/* WCAG Skip Link for Keyboard Navigation */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#00E5FF] focus:text-black focus:font-bold focus:rounded-xl focus:outline-none focus:ring-4 focus:ring-[#00FF9C]"
      >
        Skip to main content
      </a>

      {/* Global Ambient Floating Particles */}
      <AmbientBackground />

      <AnimatePresence mode="wait">
        {currentPage === 'landing' ? (
          <LandingPage onEnter={() => setCurrentPage('command')} />
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="flex flex-col min-h-screen"
          >
            {/* STADIUM COMMAND CENTER MASTER PANEL */}
            <header className="sticky top-0 z-40 bg-[#05070D]/80 backdrop-blur-md border-b border-white/[0.04] py-4 px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Left Branding */}
              <div 
                role="button"
                tabIndex={0}
                aria-label="StadiumMind branding, return to landing page"
                className="flex items-center space-x-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-xl p-1" 
                onClick={() => setCurrentPage('landing')}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setCurrentPage('landing'); }}
              >
                <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.01] border border-white/[0.08] group-hover:border-[#00E5FF]/30 transition-all">
                  <span className="font-display font-light text-xs text-[#00E5FF]">SM</span>
                  <div className="absolute inset-0 rounded-lg bg-[#00E5FF]/5 animate-pulse" />
                </div>
                <div className="text-left">
                  <h1 className="font-display font-light tracking-widest text-xs text-white uppercase flex items-center gap-1.5">
                    <span className="font-decorative">STADIUMMIND</span>
                    <span className="text-[#00E5FF] font-mono font-bold text-[9px] bg-[#00E5FF]/10 px-1 rounded">AI</span>
                  </h1>
                  <span className="text-[8px] font-mono tracking-widest text-white/40 uppercase block mt-0.5">Autonomous Control HQ</span>
                </div>
              </div>

              {/* Center Menu Switcher */}
              <nav className="flex bg-white/[0.01] border border-white/[0.04] p-1 rounded-full backdrop-blur-xl" aria-label="Console Modules">
                <button
                  type="button"
                  onClick={() => setCurrentPage('command')}
                  aria-pressed={currentPage === 'command'}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] uppercase ${
                    currentPage === 'command'
                      ? 'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20 shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                      : 'text-white/40 hover:text-white border border-transparent'
                  }`}
                >
                  🏟 Stadium Command
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('fan')}
                  aria-pressed={currentPage === 'fan'}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C] uppercase ${
                    currentPage === 'fan'
                      ? 'bg-[#00FF9C]/10 text-[#00FF9C] border border-[#00FF9C]/20 shadow-[0_0_15px_rgba(0,255,156,0.1)]'
                      : 'text-white/40 hover:text-white border border-transparent'
                  }`}
                >
                  📱 Fan Companion
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('volunteer')}
                  aria-pressed={currentPage === 'volunteer'}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 uppercase ${
                    currentPage === 'volunteer'
                      ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)]'
                      : 'text-white/40 hover:text-white border border-transparent'
                  }`}
                >
                  🙋 Volunteer Crew
                </button>
              </nav>

              {/* Right Global Stats & Clock */}
              <div className="flex items-center gap-6 text-xs font-mono">
                {/* Simulated Incident Bell */}
                <div className="relative flex items-center gap-2" role="status" aria-live="polite">
                  <Bell className={`w-4 h-4 ${activeIncident ? 'text-red-400 animate-bounce' : 'text-white/30'}`} aria-hidden="true" />
                  <span className={`text-[10px] font-bold ${activeIncident ? 'text-red-400' : 'text-[#00FF9C]'}`}>
                    {activeIncident ? 'TACTICAL EVENT' : 'CORE NORMAL'}
                  </span>
                </div>

                {/* Clock */}
                <div className="flex items-center gap-2 bg-white/[0.01] px-3 py-1.5 rounded-lg border border-white/[0.08] backdrop-blur-md" aria-label={`Current clock: ${timeStr}`}>
                  <span className="text-[#00E5FF] font-semibold">{timeStr}</span>
                </div>

                {/* Back to landing */}
                <button 
                  type="button"
                  onClick={() => setCurrentPage('landing')}
                  className="p-2 rounded-lg bg-white/[0.01] border border-white/[0.08] hover:bg-white/[0.04] text-white/40 hover:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                  title="Return to Landing"
                  aria-label="Return to main Landing view"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* MAIN ROUTED SCREENS */}
            <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-6 lg:px-12 py-8 flex flex-col gap-8">
              
              {currentPage === 'command' && (
                <div className="space-y-8">
                  {/* HERO STADIUM TWIN (Occupies nearly 70% height viewport) */}
                  <div className="w-full flex flex-col gap-3">
                    <div className="flex justify-between items-end px-1 text-left relative">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-[#00E5FF] uppercase block font-bold">SPATIAL TELEMETRY CORE</span>
                        <h2 className="text-3xl font-display font-light tracking-tight text-white flex items-center gap-2 relative">
                          <span className="font-decorative">HARD ROCK OPERATIONS CENTER</span>
                          <span className="font-calligraphy text-[#00E5FF] text-2xl font-light lowercase absolute -top-6 right-0 rotate-[-3deg] opacity-65 select-none hidden xl:inline-block">mission control</span>
                        </h2>
                      </div>
                      <div className="text-right" aria-label="Stadium match capacity status: 82,450 out of 82,450">
                        <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block font-bold">MATCH CAPACITY</span>
                        <span className="text-sm font-mono font-bold text-[#00FF9C] block">82,450 / 82,450 (100%)</span>
                      </div>
                    </div>

                    <DigitalTwin 
                      onTriggerIncident={handleTriggerIncident}
                      activeIncident={activeIncident}
                      onClearIncident={handleClearIncident}
                      crowdDensity={{ 'Sector A': 0.91, 'Sector B': activeIncident ? 0.98 : 0.88, 'Sector C': 0.76, 'Sector D': 0.82 }}
                    />
                  </div>

                  {/* PREMIUM ASYMMETRICAL STAGGERED BENTO LAYOUT (No rigid 2-column grid look) */}
                  <div className="flex flex-col gap-8">
                    
                    {/* Level 1 Bento Row: Large KPI Section spanning fully */}
                    <div className="w-full">
                      <div className="border-l border-white/20 pl-4 mb-4 text-left">
                        <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase block">Telemetry Section</span>
                        <h3 className="font-display font-light text-xl text-white uppercase tracking-wider">Operational KPI Metrics</h3>
                      </div>
                      <KPISection activeIncident={activeIncident} />
                    </div>

                    {/* Level 2 Bento Row: Staggered, asymmetric blocks */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      
                      {/* Column block A (7 of 12 span): AI Situation Room - massive live trace logs */}
                      <div className="lg:col-span-7 space-y-6">
                        <div className="border-l border-purple-500/30 pl-4 text-left">
                          <span className="text-[9px] font-mono tracking-widest text-purple-400 uppercase block">Cognitive Logic Unit</span>
                          <h3 className="font-display font-light text-xl text-white uppercase tracking-wider">Live Agent Telemetry Stream</h3>
                        </div>
                        <AISituationRoom activeIncident={activeIncident} />
                      </div>

                      {/* Column block B (5 of 12 span): Cooperative Agent Loops */}
                      <div className="lg:col-span-5 space-y-6 lg:mt-0 mt-2">
                        <div className="border-l border-emerald-500/30 pl-4 text-left">
                          <span className="text-[9px] font-mono tracking-widest text-[#00FF9C] uppercase block">Cooperative Overlook</span>
                          <h3 className="font-display font-light text-xl text-white uppercase tracking-wider">Active Swarm Status</h3>
                        </div>
                        <AIAgents activeIncident={activeIncident} />
                      </div>

                    </div>

                    {/* Level 3 Bento Row: Interactive decision and simulation comparison */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                      
                      <div className="flex flex-col gap-3">
                        <div className="border-l border-white/20 pl-4 text-left">
                          <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase block">Sequence Log</span>
                          <h4 className="font-display font-light text-base text-white uppercase tracking-wider">Mission Timeline</h4>
                        </div>
                        <MissionTimeline activeIncident={activeIncident} />
                      </div>

                      <div className="flex flex-col gap-3">
                        <div className="border-l border-cyan-500/30 pl-4 text-left">
                          <span className="text-[9px] font-mono tracking-widest text-[#00E5FF] uppercase block">Logic Trace</span>
                          <h4 className="font-display font-light text-base text-white uppercase tracking-wider">Reasoning Node Path</h4>
                        </div>
                        <DecisionTrace activeIncident={activeIncident} />
                      </div>

                      <div className="flex flex-col gap-3">
                        <div className="border-l border-emerald-500/30 pl-4 text-left">
                          <span className="text-[9px] font-mono tracking-widest text-[#00FF9C] uppercase block">Contrasting Metric</span>
                          <h4 className="font-display font-light text-base text-white uppercase tracking-wider">Simulation Sandbox</h4>
                        </div>
                        <Counterfactual />
                      </div>

                    </div>

                  </div>
                </div>
              )}

              {/* Lazy-loaded views with proper Suspense fallback frames */}
              <Suspense fallback={
                <div className="flex flex-col items-center justify-center min-h-[450px] text-white/50 font-mono text-xs gap-3">
                  <div className="w-5 h-5 border-2 border-[#00E5FF] border-t-transparent rounded-full animate-spin" />
                  <span>INITIALIZING DIGITAL ENGINE LAYER...</span>
                </div>
              }>
                {currentPage === 'fan' && <FanExperience />}
                {currentPage === 'volunteer' && <VolunteerDashboard />}
              </Suspense>

            </main>

            {/* STADIUM BAR FOOTER */}
            <footer className="py-6 px-6 lg:px-12 border-t border-white/[0.06] bg-[#05070D]/80 backdrop-blur-md text-[10px] font-mono text-white/30 flex flex-col md:flex-row justify-between items-center gap-4 uppercase tracking-widest">
              <span>FIFA WORLD CUP 2026 OPERATIONAL CORE</span>
              <div className="flex gap-4">
                <span>SYSTEM HEALTHY</span>
                <span>·</span>
                <span>SECURE AUTONOMOUS SECTOR DISPATCH</span>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
