import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

const stats = [
  { label: 'Followers Gained', value: 100000, suffix: '+', color: 'text-accent-purple' },
  { label: 'Engagement Rate', value: 18.4, suffix: '%', color: 'text-accent-pink' },
  { label: 'Revenue Generated', value: 500, suffix: 'K+', color: 'text-accent-orange' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 2000;
    const stepTime = 10;
    const totalSteps = duration / stepTime;
    const increment = (end - start) / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="tabular-nums">
      {Number.isInteger(value) ? Math.floor(count).toLocaleString() : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function CaseStudies() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const chartScale = useSpring(useTransform(scrollYProgress, [0, 0.5], [0.8, 1]), { stiffness: 100 });

  return (
    <section ref={containerRef} className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
              Data Driven<br />
              <span className="text-accent-purple">Results.</span>
            </h2>
            <div className="space-y-12">
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  <div className="text-sm font-bold uppercase tracking-widest text-white/40 mb-2">
                    {stat.label}
                  </div>
                  <div className={`text-5xl md:text-7xl font-display font-bold ${stat.color}`}>
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            style={{ scale: chartScale }}
            className="relative glass-card p-8 md:p-12 border-accent-purple/20"
          >
            {/* Visual Growth Chart Mockup */}
            <div className="aspect-square w-full relative flex flex-col justify-between">
              <div className="absolute inset-0 bg-gradient-to-t from-accent-purple/10 to-transparent" />
              
              <div className="flex justify-between items-end gap-2 h-full pb-8">
                {[40, 30, 60, 45, 80, 55, 95].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    transition={{ delay: 0.5 + (i * 0.1), duration: 0.8 }}
                    className="flex-1 bg-gradient-to-t from-accent-purple via-accent-pink to-accent-orange rounded-t-lg relative group"
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black px-2 py-1 rounded text-xs font-bold">
                      {h}K
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="border-t border-white/10 pt-4 flex justify-between text-xs font-bold text-white/30">
                <span>JAN</span>
                <span>MAR</span>
                <span>JUN</span>
                <span>SEP</span>
                <span>DEC</span>
              </div>
              
              {/* Floating Labels */}
              <div className="absolute top-8 right-8 text-right">
                <div className="text-xs uppercase tracking-widest text-white/40 mb-1">Growth Forecast</div>
                <div className="text-2xl font-display font-bold">+240% YoY</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
