import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'CEO @ TechFlow',
    content: 'DSRQ transformed our brand identity from zero to something that looks like it belongs in the Fortune 500. The growth we saw in 3 months was unprecedented.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Marcus Chen',
    role: 'Ecom Store Owner',
    content: 'Working with this team was the best decision for our Q4 campaign. Our ROAS tripled, and the creative assets were high-tier cinematic quality.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Influencer (2M+)',
    content: 'I needed a partner who understood the speed of social media. The video editing and management provided by DSRQ is lightyears ahead of anyone else.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Client <span className="text-accent-purple">Voices.</span></h2>
        <div className="flex justify-center mb-12">
          <Quote size={40} className="text-accent-purple opacity-20" />
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-12 md:p-20 text-center relative"
          >
            <p className="text-xl md:text-3xl font-display leading-relaxed mb-12 text-white/90">
              "{testimonials[index].content}"
            </p>
            
            <div className="flex flex-col items-center gap-4">
              <img 
                src={testimonials[index].avatar} 
                alt={testimonials[index].name} 
                className="w-16 h-16 rounded-full border-2 border-accent-purple p-1 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="text-center">
                <div className="font-bold text-lg">{testimonials[index].name}</div>
                <div className="text-white/40 text-sm font-bold tracking-widest uppercase">{testimonials[index].role}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex justify-center gap-6 mt-12">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full glass-card border-white/20 flex items-center justify-center hover:bg-white/10 transition-all hover:scale-110"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={next}
            className="w-12 h-12 rounded-full glass-card border-white/20 flex items-center justify-center hover:bg-white/10 transition-all hover:scale-110"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
