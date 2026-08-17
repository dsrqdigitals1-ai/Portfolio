import { motion } from 'motion/react';
import { Share2, Paintbrush, Video, Layout, BarChart3 } from 'lucide-react';

const services = [
  {
    title: 'Social Media Management',
    icon: <Share2 className="text-accent-purple" />,
    description: 'Data-driven strategies to grow your audience and build meaningful community engagement.',
    gradient: 'from-purple-500/20 to-blue-500/20'
  },
  {
    title: 'Graphic Design',
    icon: <Paintbrush className="text-accent-pink" />,
    description: 'Stunning brand identities and marketing materials that capture attention instantly.',
    gradient: 'from-pink-500/20 to-orange-500/20'
  },
  {
    title: 'Video Editing',
    icon: <Video className="text-accent-orange" />,
    description: 'High-energy reels, ads, and long-form content optimized for maximum retention.',
    gradient: 'from-orange-500/20 to-yellow-500/20'
  },
  {
    title: 'Website Design',
    icon: <Layout className="text-blue-500" />,
    description: 'Modern, high-performance websites built for conversion and smooth user experience.',
    gradient: 'from-blue-500/20 to-emerald-500/20'
  },
  {
    title: 'Digital Marketing',
    icon: <BarChart3 className="text-emerald-500" />,
    description: 'Full-funnel marketing campaigns that drive measurable ROI and business growth.',
    gradient: 'from-emerald-500/20 to-purple-500/20'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-display font-bold mb-4"
        >
          Specialized <span className="text-accent-purple">Verticals</span>
        </motion.h2>
        <p className="text-white/50 max-w-2xl mx-auto">
          Combining creative mastery with strategic precision to scale your digital presence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative perspective-1000"
          >
            <div className="glass-card p-10 h-full backdrop-blur-3xl overflow-hidden relative preserve-3d group-hover:rotate-x-2 group-hover:rotate-y-2 transition-transform duration-500">
              {/* Background Glow */}
              <div className={`absolute -inset-20 bg-gradient-to-br ${service.gradient} blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity`} />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                  Explore Service <span className="text-accent-purple">→</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {/* Placeholder for the 6th spot if needed, or just let them layout */}
      </div>
    </section>
  );
}
