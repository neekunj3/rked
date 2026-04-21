import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import MarqueeBanner from '../components/MarqueeBanner';
import HorizontalScrollGames from '../components/HorizontalScrollGames';
import StackingFeatures from '../components/StackingFeatures';
import ExtremeCTA from '../components/ExtremeCTA';
import Leaderboard from '../components/Leaderboard';

export default function Home() {
  return (
    <main>
      {/* Hero + stats bar sit in the same relative wrapper so the bar can overlap */}
      <div className="relative">
        <Hero />
        <StatsBar />
      </div>

      <MarqueeBanner />
      <HorizontalScrollGames />
      <StackingFeatures />
      <ExtremeCTA />
      <Leaderboard />
    </main>
  );
}
