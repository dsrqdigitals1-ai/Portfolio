import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '14,999',
    currency: 'PKR',
    description: 'Perfect for startups looking for consistency and basic growth.',
    features: [
      '1 Reel per Week',
      '10 Posts per Month',
      '2 Carousel Posts',
      '15 Stories (Q/A & Engagement)',
      'Basic Social Strategy',
      'Community Management',
      'Professional Support'
    ],
    isPopular: false
  },
  {
    name: 'Professional',
    price: '29,999',
    currency: 'PKR',
    description: 'Advanced scaling for brands seeking faster digital momentum.',
    features: [
      '3 Reels per Week',
      '20 Posts per Month',
      '10 Carousel Posts per Month',
      '15 Stories (Q/A & Engagement)',
      'Weekly Growth Report',
      'SEO Optimization',
      'Adv. Marketing Support'
    ],
    isPopular: true
  },
  {
    name: 'Premium',
    price: '60,999',
    currency: 'PKR',
    description: 'The ultimate powerhouse plan for market domination.',
    features: [
      'Everything in Professional',
      'Premium Sales Landing Page',
      'Digital Assets Pack',
      'Full Brand Identity Revamp',
      'Paid Ad Campaign Mgmt',
      'Selling Strategy (Digital Products)',
      'Priority 24/7 Support'
    ],
    isPopular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-accent-pink/10 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Investment <span className="text-accent-orange">Plans.</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Choose the right engine for your brand's growth and start scaling today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className={`relative glass-card p-10 flex flex-col group ${
                plan.isPopular ? 'border-accent-purple/50 bg-white/[0.08] md:scale-105' : ''
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-accent-purple to-accent-pink text-[10px] font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-accent-purple transition-colors">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-sm font-bold text-white/40 uppercase mr-1">{plan.currency}</span>
                  <span className="text-4xl font-display font-bold">{plan.price}</span>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-accent-purple/20 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-accent-purple" />
                    </div>
                    <span className="text-sm text-white/80">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all relative overflow-hidden group/btn ${
                plan.isPopular 
                  ? 'bg-accent-purple text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]' 
                  : 'glass-card border-white/20 hover:bg-white/10'
              }`}>
                <span className="relative z-10">Get Started</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
