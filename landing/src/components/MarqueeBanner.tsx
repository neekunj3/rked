export default function MarqueeBanner() {
  const text = ['RKED GLOBAL REWARDS', 'BUILT ON SOLANA', 'ELITE TIER PROTOCOL'];

  return (
    <section className="py-20 bg-white/5 dark:bg-black/10 overflow-hidden border-y border-white/5 mt-40">
      <div className="flex animate-marquee whitespace-nowrap gap-16 font-black text-8xl md:text-[10rem] opacity-[0.03] tracking-tighter">
        {[...text, ...text].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </section>
  );
}
