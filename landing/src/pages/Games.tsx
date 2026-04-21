import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, TrendingUp, Users } from 'lucide-react';
import { cn } from '../lib/utils';
import { GAMES, type GameCategory } from '../lib/games';

const CATEGORIES: GameCategory[] = ['ALL', 'CRASH', 'SLOTS', 'RACE', 'BATTLE', 'DROP', 'LIMIT'];

export default function Games() {
  const [active, setActive] = useState<GameCategory>('ALL');

  const filtered = active === 'ALL' ? GAMES : GAMES.filter((g) => g.type === active);

  return (
    <main className="pt-36 pb-24 min-h-screen">
      <div className="container mx-auto px-6">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-6 border border-white/20 shadow-xl">
            <TrendingUp size={14} className="text-primary" />
            <span className="text-xs font-black tracking-[0.2em] uppercase">All Games — Built on Solana</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-4">
            EXPLORE <br /><span className="rked-gradient">THE ARENA.</span>
          </h1>
          <p className="text-xl text-on-surface-variant font-medium max-w-xl">
            Every game settles on-chain in under 400ms. Pick your style, prove your skill.
          </p>
        </motion.div>

        {/* Live stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap gap-4 mb-10"
        >
          {[
            { icon: <Users size={14} />,    label: 'Players Online', val: '24,381' },
            { icon: <Trophy size={14} />,   label: 'Games Today',    val: '1.4M'   },
            { icon: <TrendingUp size={14}/>, label: 'Paid Out Today', val: '$2.1M'  },
          ].map(({ icon, label, val }) => (
            <div key={label} className="stat-pill gap-2">
              <span className="text-primary">{icon}</span>
              <span className="opacity-50">{label}</span>
              <span className="font-black">{val}</span>
            </div>
          ))}
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                'px-6 py-3 rounded-full font-black text-sm tracking-widest uppercase transition-all duration-200',
                active === cat
                  ? 'btn-primary shadow-[0_8px_24px_rgba(255,112,67,0.3)]'
                  : 'btn-secondary',
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Games grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((game, i) => (
              <motion.div
                key={game.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ delay: i * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card rounded-[2rem] p-7 relative overflow-hidden group cursor-pointer border border-white/10"
              >
                {/* Colour splash */}
                <div className={cn('absolute inset-0 opacity-[0.07] blur-2xl group-hover:opacity-[0.15] transition-opacity', game.color)} />

                {/* HOT badge */}
                {game.hot && (
                  <div className="absolute top-5 right-5 bg-primary text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full shadow-md">
                    HOT
                  </div>
                )}

                <div className="relative">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center mb-5">
                    <game.icon size={28} className="text-on-surface opacity-70" />
                  </div>

                  {/* Type badge */}
                  <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-2">{game.type}</div>

                  <h3 className="text-2xl font-black tracking-tight mb-2">{game.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-5">{game.desc}</p>

                  {/* Bottom row */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-black opacity-40 uppercase tracking-widest">Reward</div>
                      <div className="text-xl font-black text-primary">{game.reward}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-black opacity-40 uppercase tracking-widest">Online</div>
                      <div className="text-xl font-black">{game.players}</div>
                    </div>
                  </div>

                  <button className="btn-primary w-full mt-5 py-3 font-black text-sm">
                    Play Now
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
