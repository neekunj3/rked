import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  Gamepad2, 
  Trophy, 
  Users, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  TrendingUp, 
  Shield, 
  Zap,
  Moon,
  Sun,
  Crown,
  ArrowRight,
  Sparkles,
  Layers,
  Cpu
} from 'lucide-react';

/** --- Utils --- **/
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** --- Components --- **/

const Navbar = ({ isDark, toggleDark }: { isDark: boolean; toggleDark: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out",
      scrolled ? "py-4" : "py-8"
    )}>
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "glass w-full rounded-full px-8 py-3 flex items-center justify-between border border-white/20 shadow-2xl transition-all duration-500",
            scrolled && "shadow-primary/5 border-primary/10"
          )}
        >
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
               <Crown className="text-white fill-white/20" size={20} />
            </div>
            <span className="text-2xl font-black rked-gradient tracking-tighter">RKED</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {['Games', 'Community', 'Tournaments', 'Store'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link font-bold text-sm tracking-wide uppercase opacity-70 hover:opacity-100">
                {item}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={toggleDark}
              className="p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><Sun size={20} /></motion.div>
                ) : (
                  <motion.div key="moon" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><Moon size={20} /></motion.div>
                )}
              </AnimatePresence>
            </motion.button>
            <div className="hidden sm:flex items-center gap-4">
              <button className="text-sm font-bold opacity-70 hover:opacity-100 transition-opacity">Log In</button>
              <button className="btn-primary px-8 py-3 h-12 flex items-center font-black">
                Join Now <ArrowRight className="ml-2" size={18} />
              </button>
            </div>
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="md:hidden absolute top-28 left-6 right-6 glass rounded-[3rem] p-10 border border-white/20 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] z-40"
          >
            <div className="flex flex-col gap-8 text-center">
              {['Games', 'Community', 'Tournaments', 'Store'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-2xl font-black" onClick={() => setIsOpen(false)}>{item}</a>
              ))}
              <hr className="border-black/5 dark:border-white/5" />
              <button className="btn-secondary w-full py-5 text-xl font-black">Log In</button>
              <button className="btn-primary w-full py-5 text-xl font-black">Sign Up</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 300]);
  const rotate = useTransform(scrollY, [0, 800], [0, 15]);
  const scale = useTransform(scrollY, [0, 800], [1, 0.8]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative min-h-[110vh] flex items-center pt-40 pb-20 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
         <motion.div 
           animate={{ 
             scale: [1, 1.2, 1],
             opacity: [0.1, 0.2, 0.1],
             x: [0, 100, 0],
             y: [0, -100, 0]
           }}
           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-primary/30 blur-[160px]" 
         />
         <motion.div 
           animate={{ 
             scale: [1.2, 1, 1.2],
             opacity: [0.1, 0.15, 0.1],
             x: [0, -150, 0],
             y: [0, 150, 0]
           }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-secondary/30 blur-[140px]" 
         />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          style={{ y, rotate, scale, opacity }}
          className="text-center max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass mb-10 border border-white/20 shadow-xl"
          >
            <Sparkles size={16} className="text-primary" />
            <span className="text-xs font-black tracking-[0.2em] uppercase">The World's Most Elite Payouts</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw] font-black leading-[0.9] tracking-tighter mb-10"
          >
            THE NEW <br />
            <span className="rked-gradient">STANDARD</span> <br />
            OF PLAY.
          </motion.h1>

          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl md:text-3xl text-on-surface-variant max-w-3xl mx-auto mb-16 font-medium leading-tight"
          >
            High-frequency gaming engineered for high-frequency rewards. 
            Join 1.2M elite members in the RKED revolution.
          </motion.p>

          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <button className="btn-primary h-20 px-16 text-2xl font-black rounded-[2rem] shadow-[0_20px_50px_rgba(255,112,67,0.4)]">
              Start Your Win
            </button>
            <button className="btn-secondary h-20 px-16 text-2xl font-black rounded-[2rem]">
              View Games
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Hero Mockup Scroll Hint */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <div className="w-[2px] h-12 bg-on-surface rounded-full" />
        <span className="text-[10px] font-black tracking-widest uppercase">Scroll to win</span>
      </motion.div>
    </section>
  );
};

const HorizontalScrollGames = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  const games = [
    { title: "Rocket Stake", icon: Gamepad2, color: "bg-primary", reward: "200x", type: "CRASH" },
    { title: "Moon Rewards", icon: Star, color: "bg-secondary", reward: "Instant", type: "SLOTS" },
    { title: "Rabbit Run", icon: Shield, color: "bg-tertiary", reward: "50%+", type: "RACE" },
    { title: "Elite Clash", icon: Crown, color: "bg-indigo-600", reward: "VIP", type: "BATTLE" },
    { title: "Cyber Mint", icon: Zap, color: "bg-purple-600", reward: "Drops", type: "DROP" },
    { title: "Vault Strike", icon: Layers, color: "bg-emerald-600", reward: "1000x", type: "LIMIT" },
  ];

  return (
    <section ref={targetRef} className="horizontal-scroll-container bg-surface-container-darker">
      <div className="horizontal-scroll-sticky">
        <div className="absolute top-20 left-6 right-6 flex items-end justify-between z-20">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter mix-blend-difference text-white">HOT TITLES</h2>
          <div className="stat-pill border-white/20 text-white mix-blend-difference">SCROLL TO EXPLORE</div>
        </div>
        
        <motion.div style={{ x }} className="horizontal-scroll-content">
          {games.map((game, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02, y: -20 }}
              className="flex-shrink-0 w-[85vw] md:w-[45vw] lg:w-[35vw] h-[60vh] glass-card rounded-[3.5rem] p-12 relative overflow-hidden group border-white/10"
            >
              <div className={cn("absolute inset-0 opacity-10 blur-3xl group-hover:opacity-30 transition-opacity", game.color)} />
              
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
                      <button className="btn-secondary w-16 h-16 flex items-center justify-center rounded-full"><Trophy size={20}/></button>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const StackingFeatures = () => {
  const features = [
    {
      title: "Built for Ultra-Stability",
      desc: "Our platform processes 50,000 requests per second with sub-zero latency. Experience the most responsive rewards system ever built.",
      icon: Cpu,
      color: "bg-surface-container-high",
      tag: "INFRASTRUCTURE"
    },
    {
      title: "Global Liquid Rewards",
      desc: "Instant conversions, direct transfers, and no withdrawal wait times. Your rewards are liquid from the second you win.",
      icon: Zap,
      color: "bg-surface-container-low",
      tag: "LIQUIDITY"
    },
    {
      title: "Verified Skill-Only Play",
      desc: "Every mechanic is publicly auditable. We've removed the noise to ensure skill and strategy are the only drivers of outcome.",
      icon: Shield,
      color: "bg-surface-container",
      tag: "FAIRNESS"
    }
  ];

  return (
    <section className="container mx-auto px-6 py-40">
      <div className="mb-32 text-center max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">ENGINEERED FOR <span className="text-primary">ALPHA.</span></h2>
        <p className="text-xl md:text-3xl font-medium opacity-60">Transparency, speed, and massive upside. This is what $1B in R&D looks like.</p>
      </div>

      <div className="stacking-card-container">
        {features.map((feature, i) => (
          <div key={i} className="stacking-card">
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              className={cn(
                "glass-card p-12 md:p-24 rounded-[4rem] border-white/20 min-h-[60vh] flex flex-col md:flex-row gap-16 items-center",
                feature.color
              )}
            >
              <div className="w-full md:w-1/2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/5 dark:border-white/5 mb-8">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-[10px] font-black tracking-widest uppercase opacity-60">{feature.tag}</span>
                </div>
                <h3 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none">{feature.title}</h3>
                <p className="text-xl md:text-2xl font-medium opacity-70 mb-12 leading-relaxed">
                  {feature.desc}
                </p>
                <button className="btn-secondary px-12 py-5 text-xl font-black flex items-center gap-3">
                  Read Protocol <ChevronRight size={20} />
                </button>
              </div>
              <div className="w-full md:w-1/2 flex justify-center">
                 <div className="w-64 h-64 md:w-96 md:h-96 rounded-[3rem] bg-white/20 flex items-center justify-center animate-pulse">
                    <feature.icon size={120} className="opacity-20 translate-y-[-10%]" />
                 </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-32 bg-surface text-on-surface">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <div>
            <div className="flex items-center gap-3 mb-10">
               <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                  <Crown className="text-white fill-white/10" size={24} />
               </div>
               <span className="text-4xl font-black rked-gradient tracking-tighter">RKED</span>
            </div>
            <h4 className="text-4xl md:text-6xl font-black tracking-tighter mb-12 leading-none">
               TRANSFORMING <br /> THE VALUE OF PLAY.
            </h4>
            <div className="flex gap-4">
              {['Twitter', 'Discord', 'Github', 'Medium'].map(s => (
                <button key={s} className="btn-secondary px-6 py-3 font-black text-sm">{s}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-8 font-sans">Ecosystem</div>
              <ul className="space-y-6 font-black text-2xl tracking-tighter">
                <li><a href="#" className="hover:text-primary transition-all stroke-text">GAMES</a></li>
                <li><a href="#" className="hover:text-primary transition-all">STAKE</a></li>
                <li><a href="#" className="hover:text-primary transition-all">API</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-8 font-sans">Elite</div>
              <ul className="space-y-6 font-black text-2xl tracking-tighter">
                <li><a href="#" className="hover:text-primary transition-all">LOUNGE</a></li>
                <li><a href="#" className="hover:text-primary transition-all">VIP</a></li>
                <li><a href="#" className="hover:text-primary transition-all">PERKS</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-8 font-sans">Legal</div>
              <ul className="space-y-6 font-black text-2xl tracking-tighter">
                <li><a href="#" className="hover:text-primary transition-all">PROTO</a></li>
                <li><a href="#" className="hover:text-primary transition-all">PRIV</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="pt-16 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
           <div className="flex gap-10">
              <div>
                <div className="text-[8px] font-black tracking-widest uppercase opacity-40 mb-1">TOTAL DISTRIBUTED</div>
                <div className="text-xl font-black">$502,342,109</div>
              </div>
              <div>
                <div className="text-[8px] font-black tracking-widest uppercase opacity-40 mb-1">STAKED VALUE</div>
                <div className="text-xl font-black">$1.8B+</div>
              </div>
           </div>
           <div className="text-sm font-black opacity-30 tracking-tight">© 2026 RKED GLOBAL PROTOCOLS. VERIFIED BY ISO-9001.</div>
        </div>
      </div>
    </footer>
  );
};

/* --- Hero Parallax Section Container --- */
const HeroScrollSection = () => {
  return (
    <div className="relative">
      <Hero />
      <div className="container mx-auto px-6 -mt-20 relative z-20">
         <motion.div 
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="glass-card bg-surface p-8 rounded-[2.5rem] flex flex-wrap gap-6 justify-between items-center border-white/20 shadow-2xl"
         >
            <div className="flex gap-12 items-center overflow-x-auto no-scrollbar py-2">
               {[
                 { label: "BACKED BY", val: "YC S'24" },
                 { label: "TOTAL PAYOUTS", val: "$500M+" },
                 { label: "USER RATING", val: "4.9/5" },
                 { label: "SECURITY", val: "ISO L3" },
               ].map((item, i) => (
                 <div key={i} className="flex-shrink-0">
                    <div className="text-[8px] font-black tracking-[0.2em] uppercase opacity-40 mb-1">{item.label}</div>
                    <div className="text-xl font-black tracking-tight">{item.val}</div>
                 </div>
               ))}
            </div>
            <div className="flex gap-4">
               <span className="stat-pill">NETWORK: ONLINE</span>
               <div className="w-10 h-10 rounded-full bg-tertiary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-tertiary animate-pulse" />
               </div>
            </div>
         </motion.div>
      </div>
    </div>
  );
};

/* --- Main App --- */

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      lerp: 0.1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-page transition-colors duration-700 selection:bg-primary selection:text-white">
      <Navbar isDark={isDark} toggleDark={() => setIsDark(!isDark)} />
      
      <main>
        <HeroScrollSection />

        <section className="py-20 bg-white/5 dark:bg-black/10 overflow-hidden border-y border-white/5 mt-40">
           <div className="flex animate-marquee whitespace-nowrap gap-16 font-black text-8xl md:text-[10rem] opacity-[0.03] tracking-tighter">
             <span>RKED GLOBAL REWARDS</span>
             <span>STRATEGIC ALIGNMENT</span>
             <span>ELITE TIER PROTOCOL</span>
             <span>RKED GLOBAL REWARDS</span>
             <span>STRATEGIC ALIGNMENT</span>
             <span>ELITE TIER PROTOCOL</span>
           </div>
        </section>

        <HorizontalScrollGames />
        <StackingFeatures />
        
        {/* Extreme CTA */}
        <section className="py-40">
          <div className="container mx-auto px-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="glass-card bg-primary p-20 md:p-32 rounded-[5rem] text-center relative overflow-hidden group shadow-[0_40px_100px_-20px_rgba(255,112,67,0.3)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10 flex flex-col items-center">
                <Crown size={80} className="text-white opacity-20 mb-10" />
                <h2 className="text-6xl md:text-[8vw] font-black text-white mb-10 leading-[0.85] tracking-tighter">
                   YOUR ELITE <br /> FUTURE WAITS.
                </h2>
                <div className="flex flex-wrap justify-center gap-6">
                   <button className="bg-white text-primary text-2xl font-black px-16 py-8 rounded-[2.5rem] shadow-2xl hover:scale-105 active:scale-95 transition-all">
                      CLAIM ACCESS
                   </button>
                   <button className="bg-black/20 backdrop-blur-xl border border-white/10 text-white text-2xl font-black px-16 py-8 rounded-[2.5rem] hover:bg-black/30 transition-all">
                      VIEW PROTOCOL
                   </button>
                </div>
                <div className="mt-12 flex items-center gap-4 text-white/50 font-bold text-sm">
                   <span className="flex items-center gap-1"><Shield size={14}/> ISO VERIFIED</span>
                   <span className="flex items-center gap-1"><Users size={14}/> 1.2M+ ACTIVE</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Rewards Leaderboard */}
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
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">ELITE REWARDS <br /><span className="rked-gradient">LEADERBOARD</span></h2>
              <p className="text-xl text-on-surface-variant font-medium max-w-2xl mx-auto">Real-time ranking of our top performing strategic players and their accumulated milestones.</p>
            </div>

            <div className="max-w-4xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl"
              >
                <div className="grid grid-cols-12 px-8 py-6 bg-black/5 dark:bg-white/5 border-bottom border-black/5 dark:border-white/5 font-black text-xs tracking-widest uppercase opacity-40">
                  <div className="col-span-2">RANK</div>
                  <div className="col-span-6">PLAYER</div>
                  <div className="col-span-4 text-right">TOTAL REWARDS</div>
                </div>

                <div className="divide-y divide-black/5 dark:divide-white/5">
                  {[
                    { rank: 1, name: "alex_stake", reward: "$1,240,000", icon: "👑", color: "text-primary" },
                    { rank: 2, name: "crypto_rabbit", reward: "$892,500", icon: "🔥", color: "text-secondary" },
                    { rank: 3, name: "elite_gamer_x", reward: "$765,000", icon: "💎", color: "text-tertiary" },
                    { rank: 4, name: "zen_stake", reward: "$540,200", icon: "", color: "" },
                    { rank: 5, name: "alpha_user_99", reward: "$420,000", icon: "", color: "" },
                    { rank: 6, name: "reward_hunter", reward: "$385,150", icon: "", color: "" },
                    { rank: 7, name: "stake_master", reward: "$310,000", icon: "", color: "" },
                  ].map((player, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="grid grid-cols-12 px-8 py-8 items-center hover:bg-black/5 dark:hover:bg-white/5 transition-colors group cursor-default"
                    >
                      <div className="col-span-2 flex items-center gap-2">
                        <span className={cn("text-2xl font-black", player.rank <= 3 ? player.color : "opacity-40")}>
                          #{player.rank}
                        </span>
                      </div>
                      <div className="col-span-6 flex items-center gap-4">
                        <div className={cn("w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-xl shadow-inner", i < 3 && "border border-primary/20 bg-primary/5")}>
                          {player.icon || "👤"}
                        </div>
                        <div>
                          <div className={cn("text-xl font-black tracking-tight group-hover:text-primary transition-colors", i < 3 && "rked-gradient")}>{player.name}</div>
                          {i < 3 && <div className="text-[10px] font-black text-primary/60 tracking-widest uppercase">ELITE TIER</div>}
                        </div>
                      </div>
                      <div className="col-span-4 text-right">
                        <div className="text-2xl font-black tracking-tight">{player.reward}</div>
                        <div className="text-[10px] font-black opacity-30 tracking-widest uppercase">PROTOCOL VERIFIED</div>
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
      </main>


      <Footer />
    </div>
  );
}
