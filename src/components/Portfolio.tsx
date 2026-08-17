import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const categories = ['All', 'Social Media', 'Branding', 'Web Design', 'Ads'];

const projects = [
  { id: 1, title: 'Crypto Brand Identity', category: 'Branding', img: 'https://picsum.photos/seed/crypto/800/600' },
  { id: 2, title: 'SaaS Dashboard UI', category: 'Web Design', img: 'https://picsum.photos/seed/saas/800/600' },
  { id: 3, title: 'Luxury Fashion Reels', category: 'Social Media', img: 'https://picsum.photos/seed/fashion/800/600' },
  { id: 4, title: 'Product Launch Ads', category: 'Ads', img: 'https://picsum.photos/seed/ads/800/600' },
  { id: 5, title: 'NFT Marketplace', category: 'Web Design', img: 'https://picsum.photos/seed/nft/800/600' },
  { id: 6, title: 'Fitness App Branding', category: 'Branding', img: 'https://picsum.photos/seed/fitness/800/600' },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              Selected <span className="text-accent-pink">Works.</span>
            </h2>
            <p className="text-white/50 max-w-xl text-lg">
              A curated showcase of high-performance digital solutions across industries.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full border transition-all text-sm font-bold ${
                  activeCategory === cat 
                    ? 'bg-white text-black border-white' 
                    : 'bg-transparent text-white/50 border-white/10 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="group relative h-[400px] overflow-hidden rounded-3xl"
              >
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <div className="text-xs font-bold uppercase tracking-widest text-accent-purple mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4">
                    {project.title}
                  </h3>
                  <button className="w-fit px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all text-sm font-bold">
                    View Project
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
