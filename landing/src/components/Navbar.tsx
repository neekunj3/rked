import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Crown, Menu, X, Moon, Sun, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

type Props = { isDark: boolean; toggleDark: () => void };

export default function Navbar({ isDark, toggleDark }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Games',       to: '/games'  },
    { label: 'Community',   to: '/#community'   },
    { label: 'Tournaments', to: '/#tournaments' },
    { label: 'Store',       to: '/#store'       },
  ];

  return (
    <nav className={cn(
      'fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out',
      scrolled ? 'py-4' : 'py-8',
    )}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            'glass w-full rounded-full px-8 py-3 flex items-center justify-between border border-white/20 shadow-2xl transition-all duration-500',
            scrolled && 'shadow-primary/5 border-primary/10',
          )}
        >
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Crown className="text-white fill-white/20" size={20} />
            </div>
            <span className="text-2xl font-black rked-gradient tracking-tighter">RKED</span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="nav-link font-bold text-sm tracking-wide uppercase opacity-70 hover:opacity-100"
              >
                {label}
              </Link>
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
                  <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <Sun size={20} />
                  </motion.div>
                ) : (
                  <motion.div key="moon" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <Moon size={20} />
                  </motion.div>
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
              {navItems.map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  className="text-2xl font-black"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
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
}
