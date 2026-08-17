import { motion } from 'motion/react';
import { Send, Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import React, { useState } from 'react';

const socialLinks = [
  { icon: <Instagram size={20} />, href: '#', color: 'hover:text-accent-pink' },
  { icon: <Twitter size={20} />, href: '#', color: 'hover:text-blue-400' },
  { icon: <Linkedin size={20} />, href: '#', color: 'hover:text-blue-600' },
  { icon: <Github size={20} />, href: '#', color: 'hover:text-white' },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', project: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Message sent successfully! (Demo only)');
      setFormState({ name: '', email: '', project: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-4xl md:text-7xl font-display font-bold mb-8">
            Let's Scale <br />
            <span className="text-accent-purple">Together.</span>
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-md">
            Ready to transform your digital presence? Send a message and let's discuss your brand's next major breakthrough.
          </p>

          <div className="flex gap-6 mb-12">
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                whileHover={{ y: -5, scale: 1.1 }}
                className={`w-12 h-12 rounded-full glass-card flex items-center justify-center transition-colors ${link.color} border-white/10`}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 text-white/40">
              <span className="w-10 h-[1px] bg-white/10" />
              <span className="text-xs font-bold uppercase tracking-widest leading-none">Office</span>
            </div>
            <p className="text-white/80 font-display">Global Remote Agency</p>
            <p className="text-white/40 text-sm">hello@dsrqdigitals.com</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-10 md:p-14 border-white/5 relative"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 block">Your Name</label>
                <input 
                  required
                  type="text" 
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent-purple focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40 block">Email Address</label>
                <input 
                   required
                  type="email" 
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent-purple focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 block">Project Type</label>
              <select 
                value={formState.project}
                onChange={(e) => setFormState({...formState, project: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent-purple focus:outline-none transition-colors appearance-none"
              >
                <option value="" className="bg-bg-primary">Select a service</option>
                <option value="smm" className="bg-bg-primary">Social Media Management</option>
                <option value="design" className="bg-bg-primary">Branding & Design</option>
                <option value="video" className="bg-bg-primary">Video Editing</option>
                <option value="web" className="bg-bg-primary">Web Application</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40 block">Message</label>
              <textarea 
                required
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent-purple focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your goals..."
              />
            </div>

            <button 
              disabled={isSubmitting}
              className={`w-full py-5 rounded-xl bg-accent-purple text-white font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(139,92,246,0.3)] ${isSubmitting ? 'opacity-70' : ''}`}
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Send Message <Send size={18} /></>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
