import { motion } from 'motion/react';
import { Sparkles, Gamepad2 } from 'lucide-react';
import heroImg from '../assets/WhatsApp Image 2026-04-20 at 23.28.24 (1).jpeg';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Static ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-primary/20 blur-[160px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-secondary/20 blur-[140px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <div className="flex flex-col">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-8 border border-white/20 shadow-xl w-fit"
            >
              <Sparkles size={14} className="text-primary" />
              <span className="text-xs font-black tracking-[0.2em] uppercase">
                Built on Solana — Sub-400ms Settlements
              </span>
            </motion.div>

            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter mb-6"
            >
              THE NEW <br />
              <span className="rked-gradient">STANDARD</span> <br />
              OF PLAY.
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="text-lg md:text-xl text-on-surface-variant max-w-lg mb-10 font-medium leading-relaxed"
            >
              High-frequency gaming engineered for high-frequency rewards.
              Join 1.2M elite members in the RKED revolution.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button className="btn-primary h-14 px-10 text-base font-black rounded-[2rem] shadow-[0_16px_40px_rgba(255,112,67,0.35)]">
                Start Your Win
              </button>
              <button className="btn-secondary h-14 px-10 text-base font-black rounded-[2rem]">
                View Games
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="flex items-center gap-8 pt-8 border-t border-black/5 dark:border-white/5"
            >
              {[
                { val: '$500M+', label: 'Total Payouts'   },
                { val: '1.2M+',  label: 'Active Members'  },
                { val: '4.9/5',  label: 'User Rating'     },
              ].map(({ val, label }) => (
                <div key={label}>
                  <div className="text-2xl font-black tracking-tight">{val}</div>
                  <div className="text-xs font-bold opacity-40 uppercase tracking-widest mt-0.5">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — hero image / placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="flex items-center justify-center"
          >
            {heroImg ? (
              <img
                src={heroImg}
                alt="RKED Hero"
                className="w-full max-w-lg rounded-[2.5rem] object-cover shadow-[0_32px_80px_-12px_rgba(0,0,0,0.2)]"
              />
            ) : (
              <div className="glass-card rounded-[2.5rem] w-full aspect-square max-w-lg flex flex-col items-center justify-center gap-4 border border-white/20">
                <div className="w-20 h-20 rounded-[1.5rem] bg-primary/10 flex items-center justify-center">
                  <Gamepad2 size={40} className="text-primary opacity-60" />
                </div>
                <p className="text-sm font-black tracking-widest uppercase opacity-30">Hero Image</p>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
