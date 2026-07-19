import { useState, FormEvent, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, AlertTriangle, Languages, Shield, HeartHandshake } from 'lucide-react';
import { useMouseSpotlight } from '../hooks/useMouseSpotlight';
import { TRANSLATION_DATA, INITIAL_VOLUNTEER_TASKS, VolunteerTask } from '../data/stadiumData';

interface VolunteerPanelCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

function VolunteerPanelCard({ title, icon, children, footer }: VolunteerPanelCardProps) {
  const { ref: cardRef, handleMouseMove } = useMouseSpotlight<HTMLDivElement>();

  return (
    <article 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      aria-labelledby={`card-header-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className="rounded-2xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-xl p-6 flex flex-col justify-between min-h-[480px] relative overflow-hidden group/vol transition-all duration-500 hover:border-white/[0.08]"
    >
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover/vol:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(0, 255, 156, 0.05), transparent 80%)`
        }}
      />
      <div className="relative z-10 text-left">
        <div className="flex items-center gap-2 pb-3 border-b border-white/[0.04] mb-4">
          <div aria-hidden="true">{icon}</div>
          <h4 id={`card-header-${title.toLowerCase().replace(/\s+/g, '-')}`} className="font-display font-light text-white text-base uppercase tracking-wider">{title}</h4>
        </div>
        {children}
      </div>
      {footer && <div className="relative z-10">{footer}</div>}
    </article>
  );
}

export default function VolunteerDashboard() {
  const [tasks, setTasks] = useState<VolunteerTask[]>(INITIAL_VOLUNTEER_TASKS);
  const [selectedLanguage, setSelectedLanguage] = useState<'spanish' | 'japanese' | 'french' | 'german'>('spanish');
  const [selectedPhrase, setSelectedPhrase] = useState<'toilet' | 'lostTicket' | 'taxi' | 'umbrella'>('toilet');
  
  // SECURE INPUT: Sanitize inputs to prevent cross-site scripting (XSS)
  const [reportText, setReportText] = useState('');
  const [selectedSector, setSelectedSector] = useState('Sector B Gate 3');
  const [selectedSituation, setSelectedSituation] = useState('Crowd Surge');
  const [reportSuccess, setReportSuccess] = useState(false);

  const toggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t));
  };

  const handleReportIncident = (e: FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) return;

    // Secure input sanitization: strip any potential script or HTML tags
    const sanitizedText = reportText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');

    console.log('Sending sanitized emergency payload:', {
      sector: selectedSector,
      situation: selectedSituation,
      details: sanitizedText
    });

    setReportSuccess(true);
    setReportText('');
    setTimeout(() => setReportSuccess(false), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-6 w-full max-w-7xl mx-auto text-[#F3F4F6] px-4 font-sans relative z-10 selection:bg-[#00E5FF]/20">
      
      {/* Title block */}
      <div className="lg:col-span-3 pb-4 border-b border-white/[0.04] mb-4 text-left">
        <span className="text-[10px] font-mono tracking-[0.3em] text-[#00FF9C] uppercase block mb-1 font-bold">STADIUM FIELD CREW CORE</span>
        <h2 className="font-display font-light text-4xl text-white tracking-tight">FIELD COORDINATION CONSOLE</h2>
        <p className="text-sm text-white/50 mt-2 font-light max-w-2xl leading-relaxed">
          Empowering stadium volunteers and security crews on the ground with instant micro-task dispatches, direct emergency communication channels, and multilingual phonetic assistance.
        </p>
      </div>

      {/* COLUMN 1: ASSIGNED TASKS */}
      <VolunteerPanelCard 
        title="Active Dispatches"
        icon={<ClipboardList className="w-5 h-5 text-[#00FF9C]" />}
        footer={
          <div className="pt-4 border-t border-white/[0.04] text-[9px] font-mono text-white/30 flex justify-between tracking-widest uppercase" aria-hidden="true">
            <span>CREW ID: VOL_4821</span>
            <span>COMPLETED: {tasks.filter(t => t.status === 'completed').length}/{tasks.length}</span>
          </div>
        }
      >
        <div className="flex flex-col gap-3 min-h-[300px]">
          {tasks.map((task) => {
            let urgencyBadge = 'bg-white/5 text-white/50';
            if (task.urgency === 'high') urgencyBadge = 'bg-red-500/10 text-red-400 border border-red-500/15 font-bold';
            else if (task.urgency === 'medium') urgencyBadge = 'bg-orange-500/10 text-orange-400 border border-orange-500/15 font-bold';

            const isCompleted = task.status === 'completed';

            return (
              <div 
                key={task.id} 
                className={`p-3.5 rounded-xl border transition-all duration-300 flex items-start gap-3 justify-between text-left ${
                  isCompleted 
                     ? 'bg-emerald-500/[0.01] border-emerald-500/10 opacity-40' 
                     : 'bg-white/[0.005] border-white/[0.03] hover:bg-white/[0.015] hover:border-white/10'
                }`}
              >
                <div className="flex items-start gap-3 text-left">
                  <button 
                    type="button"
                    onClick={() => toggleTaskStatus(task.id)}
                    aria-label={`Mark task "${task.title}" as ${isCompleted ? 'pending' : 'completed'}`}
                    aria-pressed={isCompleted}
                    className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                      isCompleted
                        ? 'bg-[#00FF9C] border-[#00FF9C] text-black'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    {isCompleted && <span className="text-[10px] font-extrabold" aria-hidden="true">✓</span>}
                  </button>

                  <div>
                    <div className={`text-xs font-semibold ${isCompleted ? 'line-through text-white/20' : 'text-white font-display'}`}>
                      {task.title}
                    </div>
                    <div className="text-[10px] text-white/40 mt-1 flex items-center gap-1.5 font-mono">
                      <span className="text-white/20">LOC:</span> {task.location}
                    </div>
                  </div>
                </div>

                <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider shrink-0 ${urgencyBadge}`}>
                  {task.urgency}
                </span>
              </div>
            );
          })}
        </div>
      </VolunteerPanelCard>

      {/* COLUMN 2: FIELD REPORT */}
      <VolunteerPanelCard 
        title="Incident Reporter"
        icon={<AlertTriangle className="w-5 h-5 text-red-400" />}
        footer={
          <div className="pt-4 border-t border-white/[0.04] text-[9px] font-mono text-white/30 flex items-center gap-1.5 tracking-widest uppercase" aria-hidden="true">
            <Shield className="w-3.5 h-3.5 text-white/30" />
            <span>ENCRYPTED FEED TRANSMISSION</span>
          </div>
        }
      >
        <div className="flex flex-col gap-3 text-left min-h-[300px]">
          <p className="text-xs text-white/40 leading-relaxed font-light mb-2">
            Instantly report queuing build-ups, safety concerns, or medical emergencies directly into the central autonomous agent decision core.
          </p>

          <form onSubmit={handleReportIncident} className="space-y-4">
            <div>
              <label htmlFor="field-sector" className="text-[9px] font-mono tracking-widest text-white/30 block mb-1.5 font-bold uppercase">LOCATION SECTOR / GATE</label>
              <select 
                id="field-sector"
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="w-full bg-black/40 border border-white/[0.04] p-2.5 rounded-xl text-xs font-mono text-white outline-none focus:border-[#00E5FF] focus-visible:ring-2 focus-visible:ring-[#00E5FF] transition-all cursor-pointer"
              >
                <option value="Sector B Gate 3">Sector B - Gate 3 (East)</option>
                <option value="Sector C Concourse">Sector C - Concourse Row 12</option>
                <option value="Sector A Entrance">Sector A - North Plaza</option>
                <option value="Sector D Transit Hub">Sector D - Transit Shuttle Terminal</option>
              </select>
            </div>

            <div>
              <label htmlFor="situation-type" className="text-[9px] font-mono tracking-widest text-white/30 block mb-1.5 font-bold uppercase">SITUATION TYPE</label>
              <select 
                id="situation-type"
                value={selectedSituation}
                onChange={(e) => setSelectedSituation(e.target.value)}
                className="w-full bg-black/40 border border-white/[0.04] p-2.5 rounded-xl text-xs font-mono text-white outline-none focus:border-[#00E5FF] focus-visible:ring-2 focus-visible:ring-[#00E5FF] transition-all cursor-pointer"
              >
                <option value="Crowd Surge">Crowd Surge / Queue Delay</option>
                <option value="Medical">Medical Request / Heat Stroke</option>
                <option value="Accessibility">Accessibility / Wheelchair block</option>
                <option value="Facilities">Facilities repair required</option>
              </select>
            </div>

            <div>
              <label htmlFor="incident-desc" className="text-[9px] font-mono tracking-widest text-white/30 block mb-1.5 font-bold uppercase">INCIDENT DETAILS</label>
              <textarea 
                id="incident-desc"
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Describe actual spectator conditions..."
                className="w-full h-16 bg-black/40 border border-white/[0.04] p-2.5 rounded-xl text-xs text-white outline-none focus:border-[#00E5FF] focus-visible:ring-2 focus-visible:ring-[#00E5FF] placeholder-white/20 resize-none transition-all"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 bg-red-500/10 hover:bg-red-500 hover:text-black text-red-400 font-bold rounded-xl text-xs font-display tracking-widest transition-all duration-300 cursor-pointer border border-red-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black uppercase"
            >
              DISPATCH EMERGENCY ALARM
            </button>
          </form>

          <AnimatePresence>
            {reportSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                className="p-3 rounded-xl bg-[#00FF9C]/10 border border-[#00FF9C]/15 text-center text-[10px] font-mono text-[#00FF9C] tracking-wide"
              >
                ✓ Transmission successful. CENTRAL CORE synchronized.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </VolunteerPanelCard>

      {/* COLUMN 3: TRANSLATION */}
      <VolunteerPanelCard 
        title="Acoustic Translator"
        icon={<Languages className="w-5 h-5 text-[#00E5FF]" />}
        footer={
          <div className="pt-4 border-t border-white/[0.04] text-[9px] font-mono text-white/30 flex items-center gap-1.5 tracking-widest uppercase" aria-hidden="true">
            <HeartHandshake className="w-3.5 h-3.5 text-white/30" />
            <span>SUPPORT ALL FANS WITH RESPECT</span>
          </div>
        }
      >
        <div className="flex flex-col gap-3 text-left min-h-[300px]">
          <p className="text-xs text-white/40 leading-relaxed font-light mb-2">
            Communicate easily with international fans using instant pre-verified micro-translations for crucial venue guidance.
          </p>

          <div className="space-y-4">
            {/* Language Selection Buttons */}
            <div>
              <span className="text-[9px] font-mono tracking-widest text-white/30 block mb-2 font-bold uppercase">TARGET SPECTATOR DIALECT</span>
              <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Target language">
                {(['spanish', 'french', 'japanese', 'german'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLanguage(lang)}
                    aria-pressed={selectedLanguage === lang}
                    className={`py-1.5 px-2.5 rounded-lg text-[9px] font-mono font-bold tracking-wider transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-black uppercase ${
                      selectedLanguage === lang
                        ? 'bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]'
                        : 'bg-white/[0.01] border-white/[0.04] hover:border-white/15 text-white/40'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Common Phrases */}
            <div>
              <span className="text-[9px] font-mono tracking-widest text-white/30 block mb-2 font-bold uppercase">PRESET SPECTATOR CONCERNS</span>
              <div className="flex flex-col gap-1" role="group" aria-label="Select common phrase">
                {(['toilet', 'lostTicket', 'taxi', 'umbrella'] as const).map((phrase) => {
                  let label = 'Where is the restroom?';
                  if (phrase === 'lostTicket') label = 'I lost my digital ticket.';
                  else if (phrase === 'taxi') label = 'Where is the taxi stand?';
                  else if (phrase === 'umbrella') label = 'Umbrellas are not permitted.';

                  return (
                    <button
                      key={phrase}
                      type="button"
                      onClick={() => setSelectedPhrase(phrase)}
                      aria-pressed={selectedPhrase === phrase}
                      className={`py-1.5 px-2.5 text-left rounded-lg text-[11px] font-sans transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-1 focus-visible:ring-offset-black ${
                        selectedPhrase === phrase
                          ? 'bg-white/5 border-white/10 text-white font-medium'
                          : 'bg-transparent border-transparent hover:bg-white/[0.015] text-white/40'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Output Panel */}
            <div className="p-4 rounded-xl bg-black/40 border border-white/[0.04] space-y-2 text-left" role="region" aria-live="polite">
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest block font-bold">VERIFIED SPOKEN OUTCOME</span>
              <div className="text-[#00E5FF] font-display font-bold text-sm leading-snug">
                {TRANSLATION_DATA[selectedLanguage][selectedPhrase].trans}
              </div>
              <div className="text-[10px] font-mono text-white/40 pt-1.5 border-t border-white/[0.04] leading-normal" aria-label={`Phonetic pronunciation: ${TRANSLATION_DATA[selectedLanguage][selectedPhrase].phon}`}>
                Phonetic: <span className="text-[#00FF9C]">{TRANSLATION_DATA[selectedLanguage][selectedPhrase].phon}</span>
              </div>
            </div>
          </div>
        </div>
      </VolunteerPanelCard>

    </div>
  );
}
