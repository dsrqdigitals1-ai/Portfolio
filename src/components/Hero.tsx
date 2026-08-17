import { motion } from 'motion/react';
import { ChevronRight, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-purple/10 rounded-full blur-[120px] -z-10" />

      {/* Avatar Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative mb-8"
      >
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full neon-ring p-1 overflow-hidden group">
          <div className="w-full h-full rounded-full overflow-hidden bg-bg-secondary relative">
            {/* Using a high quality 3D avatar that matches the user's upload */}
            <img 
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=800&auto=format&fit=crop" 
              alt="DSRQ Digitals Avatar" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        
        <motion.div 
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-2 -right-4 glass-card px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-accent-purple"
        >
          Web Designer
        </motion.div>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute -bottom-2 -left-4 glass-card px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-accent-pink"
        >
          Growth Expert
        </motion.div>
      </motion.div>

      {/* Text Content */}
      <div className="text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span className="inline-block px-4 py-1 glass-card text-[10px] font-bold uppercase tracking-[0.2em] text-accent-orange mb-6">
            Authority Performance Agency
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6 leading-tight">
            Scale Your Brand From <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple via-accent-pink to-accent-orange transition-all duration-500 hover:brightness-125">
              0 → 100K+ Followers
            </span>
          </h1>
          <p className="text-base md:text-lg text-white/50 mb-10 max-w-xl mx-auto leading-relaxed">
            Multi-disciplinary digital services for startups and creators looking to dominate their market with high-tier visuals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group relative px-8 py-3.5 rounded-full bg-accent-purple text-white font-bold transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] active:scale-95">
            <span className="relative z-10 flex items-center gap-2">
              Book a Call <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button className="px-8 py-3.5 rounded-full glass-card text-white font-bold hover:bg-white/10 transition-all border-white/10">
            View Case Studies
          </button>
        </motion.div>
      </div>
    </section>
  );
}
