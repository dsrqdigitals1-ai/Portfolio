import { motion } from 'motion/react';

const skills = [
  { name: 'Strategy', level: 95 },
  { name: 'Motion Graphics', level: 88 },
  { name: 'Paid Ads', level: 92 },
  { name: 'Development', level: 85 },
  { name: 'Branding', level: 90 },
];

const timeline = [
  { year: '2021', title: 'Founded DSRQ DIGITALS', desc: 'Started with basic graphic design and social media management.' },
  { year: '2022', title: 'Expansion Phase', desc: 'Integrated video editing and web design departments.' },
  { year: '2023', title: '100K Agency Milestone', desc: 'Helped our first 5 clients reach 100K+ followers organically.' },
  { year: '2024', title: 'AI Integration', desc: 'Adopting AI-driven workflows for hyper-efficient content creation.' },
];

export default function Skills() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs font-bold uppercase tracking-widest text-accent-purple mb-4">Milestones</div>
          <h2 className="text-4xl font-display font-bold mb-12">Building Authority <br className="hidden md:block" /> Since 2021.</h2>
          
          <div className="space-y-12 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
            {timeline.map((item, i) => (
              <div key={item.year} className="relative pl-10">
                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-accent-purple border-4 border-bg-primary shadow-[0_0_10px_rgba(139,92,246,1)] z-10" />
                <div className="text-sm font-bold text-accent-purple mb-1">{item.year}</div>
                <h3 className="text-xl font-display font-bold mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill Bars */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs font-bold uppercase tracking-widest text-accent-pink mb-4">Core Expertise</div>
          <h2 className="text-4xl font-display font-bold mb-12">The Skillset That <br className="hidden md:block" /> Drives Growth.</h2>
          
          <div className="space-y-8">
            {skills.map((skill, i) => (
              <div key={skill.name}>
                <div className="flex justify-between items-end mb-3">
                  <span className="font-display font-bold text-lg">{skill.name}</span>
                  <span className="text-white/40 text-xs font-bold tracking-widest">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-accent-purple via-accent-pink to-accent-orange"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 glass-card p-8 border-accent-pink/20">
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2 italic">
              "Authority isn't given, it's engineered."
            </h4>
            <p className="text-white/60 text-sm italic">
              Every pixel and every strategy is meticulously crafted to ensure your brand doesn't just exist—it dominates the digital landscape.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
