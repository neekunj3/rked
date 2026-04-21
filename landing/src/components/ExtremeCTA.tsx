import { motion } from 'motion/react';
import { Crown, Shield, Users } from 'lucide-react';

export default function ExtremeCTA() {
  return (
    <section className="py-40">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="p-20 md:p-32 rounded-[5rem] text-center relative overflow-hidden group"
          style={{
            background: 'linear-gradient(135deg, #FF8A65 0%, #FF7043 45%, #F4511E 100%)',
            boxShadow: '0 40px 100px -20px rgba(255,112,67,0.45), inset 0 1px 0 rgba(255,255,255,0.25)',
          }}
        >
          {/* Radial highlight on hover */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18)_0%,transparent_65%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          {/* Glass rim */}
          <div className="absolute inset-x-0 top-0 h-px bg-white/30 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            <Crown size={80} className="text-white/25 mb-10" />
            <h2
              className="text-6xl md:text-[8vw] font-black text-white mb-10 leading-[0.85] tracking-tighter"
              style={{ textShadow: '0 2px 24px rgba(0,0,0,0.15)' }}
            >
              YOUR ELITE <br /> FUTURE WAITS.
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
              <button
                className="bg-white text-2xl font-black px-16 py-8 rounded-[2.5rem] shadow-2xl hover:scale-105 active:scale-95 transition-all"
                style={{ color: '#FF7043' }}
              >
                CLAIM ACCESS
              </button>
              <button className="bg-black/15 backdrop-blur-xl border border-white/20 text-white text-2xl font-black px-16 py-8 rounded-[2.5rem] hover:bg-black/25 transition-all">
                VIEW PROTOCOL
              </button>
            </div>
            <div className="mt-12 flex items-center gap-4 text-white/60 font-bold text-sm">
              <span className="flex items-center gap-1"><Shield size={14} /> BUILT ON SOLANA</span>
              <span className="flex items-center gap-1"><Users size={14} /> 1.2M+ ACTIVE</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
