import { Link } from 'react-router-dom';
import { Crown } from 'lucide-react';

export default function Footer() {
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
            <div className="flex gap-4 flex-wrap">
              {['Twitter', 'Discord', 'Github', 'Medium'].map((s) => (
                <button key={s} className="btn-secondary px-6 py-3 font-black text-sm">{s}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-8">Ecosystem</div>
              <ul className="space-y-6 font-black text-2xl tracking-tighter">
                <li><Link to="/games" className="hover:text-primary transition-all">GAMES</Link></li>
                <li><a href="#" className="hover:text-primary transition-all">STAKE</a></li>
                <li><a href="#" className="hover:text-primary transition-all">API</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-8">Community</div>
              <ul className="space-y-6 font-black text-2xl tracking-tighter">
                <li><a href="#" className="hover:text-primary transition-all">LOUNGE</a></li>
                <li><a href="#" className="hover:text-primary transition-all">VIP</a></li>
                <li><a href="#" className="hover:text-primary transition-all">PERKS</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-8">Legal</div>
              <ul className="space-y-6 font-black text-2xl tracking-tighter">
                <li><a href="#" className="hover:text-primary transition-all">TERMS</a></li>
                <li><a href="#" className="hover:text-primary transition-all">PRIVACY</a></li>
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
              <div className="text-[8px] font-black tracking-widest uppercase opacity-40 mb-1">CHAIN</div>
              <div className="text-xl font-black">SOLANA</div>
            </div>
          </div>
          <div className="text-sm font-black opacity-30 tracking-tight">
            © 2026 RKED. BUILT ON SOLANA. CURRENTLY IN BUILD PHASE.
          </div>
        </div>
      </div>
    </footer>
  );
}
