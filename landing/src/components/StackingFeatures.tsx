import { motion } from 'motion/react';
import { Cpu, Zap, Shield, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

const features = [
  {
    title: 'Built on Solana',
    desc: 'Every game mechanic settles on-chain in under 400ms. No centralised intermediary — your wins are provably yours the instant you earn them.',
    icon: Zap,
    color: 'bg-surface-container-high',
    tag: 'INFRASTRUCTURE',
  },
  {
    title: 'Global Liquid Rewards',
    desc: 'Instant SPL token payouts, direct wallet transfers, zero withdrawal delays. Your rewards are liquid from the second you win.',
    icon: Cpu,
    color: 'bg-surface-container-low',
    tag: 'LIQUIDITY',
  },
  {
    title: 'Verified Skill-Only Play',
    desc: 'Every mechanic is publicly auditable on-chain. Skill and strategy are the only drivers of outcome — the protocol enforces it.',
    icon: Shield,
    color: 'bg-surface-container',
    tag: 'FAIRNESS',
  },
];

export default function StackingFeatures() {
  return (
    <section className="container mx-auto px-6 py-40">
      <div className="mb-32 text-center max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">
          ENGINEERED FOR <span className="text-primary">ALPHA.</span>
        </h2>
        <p className="text-xl md:text-3xl font-medium opacity-60">
          Transparency, speed, and massive upside — powered by Solana.
        </p>
      </div>

      <div className="stacking-card-container">
        {features.map((feature, i) => (
          <div key={i} className="stacking-card">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              className={cn(
                'glass-card p-12 md:p-24 rounded-[4rem] border-white/20 min-h-[60vh] flex flex-col md:flex-row gap-16 items-center',
                feature.color,
              )}
            >
              <div className="w-full md:w-1/2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/5 dark:border-white/5 mb-8">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-[10px] font-black tracking-widest uppercase opacity-60">{feature.tag}</span>
                </div>
                <h3 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none">{feature.title}</h3>
                <p className="text-xl md:text-2xl font-medium opacity-70 mb-12 leading-relaxed">{feature.desc}</p>
                <button className="btn-secondary px-12 py-5 text-xl font-black flex items-center gap-3">
                  Read Protocol <ChevronRight size={20} />
                </button>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="w-64 h-64 md:w-96 md:h-96 rounded-[3rem] bg-white/20 flex items-center justify-center animate-pulse">
                  <feature.icon size={120} className="opacity-20 -translate-y-4" />
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
