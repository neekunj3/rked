import { motion } from 'motion/react';
import { Trophy, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const players = [
  { rank: 1, name: 'alex_stake',     reward: '$1,240,000', icon: '👑', color: 'text-primary' },
  { rank: 2, name: 'crypto_rabbit',  reward: '$892,500',   icon: '🔥', color: 'text-secondary' },
  { rank: 3, name: 'elite_gamer_x',  reward: '$765,000',   icon: '💎', color: 'text-tertiary' },
  { rank: 4, name: 'zen_stake',      reward: '$540,200',   icon: '',   color: '' },
  { rank: 5, name: 'alpha_user_99',  reward: '$420,000',   icon: '',   color: '' },
  { rank: 6, name: 'reward_hunter',  reward: '$385,150',   icon: '',   color: '' },
  { rank: 7, name: 'stake_master',   reward: '$310,000',   icon: '',   color: '' },
];

export default function Leaderboard() {
  return (
    <section id="leaderboard" className="py-32 bg-surface-container-low/30 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full glass mb-6 border border-white/20 shadow-sm"
          >
            <Trophy size={14} className="text-primary" />
            <span className="text-[10px] font-black tracking-widest uppercase">Global Hall of Fame</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            ELITE REWARDS <br /><span className="rked-gradient">LEADERBOARD</span>
          </h2>
          <p className="text-xl text-on-surface-variant font-medium max-w-2xl mx-auto">
            Real-time ranking of our top performing strategic players and their accumulated milestones.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl"
          >
            <div className="grid grid-cols-12 px-8 py-6 bg-black/5 dark:bg-white/5 font-black text-xs tracking-widest uppercase opacity-40">
              <div className="col-span-2">RANK</div>
              <div className="col-span-6">PLAYER</div>
              <div className="col-span-4 text-right">TOTAL REWARDS</div>
            </div>

            <div className="divide-y divide-black/5 dark:divide-white/5">
              {players.map((player, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="grid grid-cols-12 px-8 py-8 items-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors group cursor-default"
                >
                  <div className="col-span-2">
                    <span className={cn('text-2xl font-black', player.rank <= 3 ? player.color : 'opacity-40')}>
                      #{player.rank}
                    </span>
                  </div>
                  <div className="col-span-6 flex items-center gap-4">
                    <div className={cn('w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-xl shadow-inner', i < 3 && 'border border-primary/20 bg-primary/5')}>
                      {player.icon || '👤'}
                    </div>
                    <div>
                      <div className={cn('text-xl font-black tracking-tight group-hover:text-primary transition-colors', i < 3 && 'rked-gradient')}>
                        {player.name}
                      </div>
                      {i < 3 && <div className="text-[10px] font-black text-primary/60 tracking-widest uppercase">ELITE TIER</div>}
                    </div>
                  </div>
                  <div className="col-span-4 text-right">
                    <div className="text-2xl font-black tracking-tight">{player.reward}</div>
                    <div className="text-[10px] font-black opacity-30 tracking-widest uppercase">SOLANA VERIFIED</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="px-8 py-10 bg-black/5 dark:bg-white/5 text-center">
              <button className="text-sm font-black tracking-widest uppercase opacity-60 hover:opacity-100 hover:text-primary transition-all flex items-center gap-2 mx-auto">
                View Full Standing <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
