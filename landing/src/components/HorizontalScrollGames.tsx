import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Trophy } from 'lucide-react';
import { cn } from '../lib/utils';
import { GAMES } from '../lib/games';

export default function HorizontalScrollGames() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-65%']);

  // show the first 6 featured games in the scroll
  const featured = GAMES.slice(0, 6);

  return (
    <section ref={targetRef} className="horizontal-scroll-container bg-surface-container-darker">
      <div className="horizontal-scroll-sticky">
        <div className="absolute top-20 left-6 right-6 flex items-end justify-between z-20">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mix-blend-difference text-white">
            HOT TITLES
          </h2>
          <div className="stat-pill border-white/20 text-white mix-blend-difference">
            SCROLL TO EXPLORE
          </div>
        </div>

        <motion.div style={{ x }} className="horizontal-scroll-content mt-12">
          {featured.map((game, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, y: -20 }}
              className="shrink-0 w-[85vw] md:w-[45vw] lg:w-[35vw] h-[60vh] glass-card rounded-[3.5rem] p-12 relative overflow-hidden group border-white/10"
            >
              <div className={cn('absolute inset-0 opacity-10 blur-3xl group-hover:opacity-30 transition-opacity', game.color)} />

              <div className="relative h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10">
                    <game.icon size={40} className="text-on-surface" />
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-black opacity-40 mb-1">{game.type}</div>
                    <div className="text-3xl font-black text-primary">{game.reward}</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">{game.title}</h3>
                  <div className="flex items-center gap-4">
                    <button className="btn-primary px-10 py-5 text-lg font-black">Play Game</button>
                    <button className="btn-secondary w-16 h-16 flex items-center justify-center rounded-full">
                      <Trophy size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
