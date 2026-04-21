import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Games from './pages/Games';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  /* Lenis smooth scroll */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      lerp: 0.1,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  /* Dark mode class toggle */
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-page transition-colors duration-700 selection:bg-primary selection:text-white">
        <Navbar isDark={isDark} toggleDark={() => setIsDark((d) => !d)} />
        <Routes>
          <Route path="/"      element={<Home />} />
          <Route path="/games" element={<Games />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
