import { motion } from 'motion/react';

// Generate static particle data once at module scope to avoid re-generating random positions on every render
const STATIC_PARTICLES = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  left: `${(i * 4.1 + Math.sin(i) * 3) % 100}%`, // Determinstic pseudo-random spread
  top: `${(i * 7.3 + Math.cos(i) * 5) % 100}%`,
  delay: (i * 0.3) % 8,
  duration: 12 + ((i * 1.7) % 13),
  size: 2 + ((i * 1.1) % 3),
}));

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-50 bg-[#05070D] overflow-hidden select-none pointer-events-none">
      {/* Dynamic Animated Aurora Gradient Mesh */}
      <motion.div 
        animate={{
          rotate: [0, 120, 240, 360],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-[-20%] left-[-10%] w-[120vw] h-[120vw] opacity-35 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.08)_0%,rgba(0,255,156,0.04)_30%,rgba(192,132,252,0.03)_60%,transparent_80%)] blur-[120px] pointer-events-none"
      />

      {/* Primary Cyan Tactical Orb */}
      <motion.div 
        animate={{
          x: [0, 80, -50, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[10%] left-[15%] w-[45vw] h-[45vw] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.07)_0%,rgba(0,0,0,0)_70%)] blur-3xl pointer-events-none"
      />
      
      {/* Green Operational Orb */}
      <motion.div 
        animate={{
          x: [0, -70, 60, 0],
          y: [0, 80, -40, 0],
          scale: [0.95, 1.1, 0.9, 1.05],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-[15%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(0,255,156,0.05)_0%,rgba(0,0,0,0)_70%)] blur-3xl pointer-events-none"
      />

      {/* Purple Intelligence / AI Orb */}
      <motion.div 
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -80, 50, 0],
          scale: [0.9, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[40%] right-[20%] w-[35vw] h-[35vw] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.06)_0%,rgba(0,0,0,0)_70%)] blur-3xl pointer-events-none"
      />

      {/* Cyber Grid with Slow Moving Animation */}
      <motion.div 
        animate={{
          backgroundPosition: ['0px 0px', '40px 40px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px), 
                            linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
          backgroundSize: '45px 45px',
        }}
      />

      {/* Central Cyan Radial Tactical Glow */}
      <div 
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.08) 0%, transparent 65%)',
        }}
      />

      {/* Slow Moving Diagonal Light Rays */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
          rotate: [-15, -12, -15],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(110deg, transparent, transparent 120px, rgba(0, 229, 255, 0.015) 150px, rgba(0, 255, 156, 0.01) 180px, transparent 300px)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Rising Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {STATIC_PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: '100%' }}
            animate={{
              y: ['105vh', '-10vh'],
              opacity: [0, 0.7, 0.7, 0],
              x: ['0px', `${(Math.sin(p.id) * 30).toFixed(0)}px`],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: 'absolute',
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              backgroundColor: p.id % 2 === 0 ? '#00E5FF' : '#00FF9C',
              boxShadow: p.id % 2 === 0 ? '0 0 8px #00E5FF' : '0 0 8px #00FF9C',
            }}
          />
        ))}
      </div>

      {/* Noise Grain Film Layer */}
      <div className="noise-overlay" />

      {/* Ambient Vignette for deep theater depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_30%,#05070D_95%)] pointer-events-none" />
    </div>
  );
}
