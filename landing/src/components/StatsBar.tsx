import { motion } from 'motion/react';

export default function StatsBar() {
  const stats = [
    { label: 'BUILT ON',      val: 'SOLANA'   },
    { label: 'TOTAL PAYOUTS', val: '$500M+'   },
    { label: 'USER RATING',   val: '4.9 / 5'  },
    { label: 'AVG SETTLE',    val: '< 400ms'  },
  ];

  return (
    <div className="container mx-auto px-6 -mt-20 relative z-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card bg-surface p-8 rounded-[2.5rem] flex flex-wrap gap-6 justify-between items-center border-white/20 shadow-2xl"
      >
        <div className="flex gap-12 items-center overflow-x-auto no-scrollbar py-2">
          {stats.map((item) => (
            <div key={item.label} className="shrink-0">
              <div className="text-[8px] font-black tracking-[0.2em] uppercase opacity-40 mb-1">
                {item.label}
              </div>
              <div className="text-xl font-black tracking-tight">{item.val}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          <span className="stat-pill">NETWORK: ONLINE</span>
          <div className="w-10 h-10 rounded-full bg-tertiary/20 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-tertiary animate-pulse" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
