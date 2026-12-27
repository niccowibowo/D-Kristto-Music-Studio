import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

function Navbar({ onMenuOpen }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(!isHome);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      if (isHome) {
        setPastHero(window.scrollY > window.innerHeight * 0.8);
      } else {
        setPastHero(true);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const useDarkText = !isHome || pastHero;
  const textColor = useDarkText ? 'text-charcoal' : 'text-cream';
  const showBg = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        showBg ? 'bg-cream/80 backdrop-blur-md' : ''
      }`}
    >
      {/* Announcement pill */}
      <div className="flex justify-center pt-4 pb-1">
        <div className="rounded-full bg-burgundy px-3 py-1 md:px-4 md:py-1.5 text-[9px] md:text-[10px] font-medium uppercase tracking-[0.25em] md:tracking-[0.3em] text-cream whitespace-nowrap">
          Welcome to D'Krissto Music Studio
        </div>
      </div>

      {/* Main row */}
      <div
        className={`flex items-center justify-between px-6 md:px-10 pb-5 pt-2 ${textColor} transition-colors duration-500`}
      >
        <Link to="/" className="group flex items-baseline gap-3">
          <span className="font-serif-display text-2xl tracking-tight md:text-3xl">
            D'Krissto
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.3em] opacity-70 transition-opacity group-hover:opacity-100 sm:inline">
            Music Studio — Jember
          </span>
        </Link>

        <button
          onClick={onMenuOpen}
          aria-label="Open menu"
          className="group flex items-center gap-2 transition-opacity hover:opacity-70"
        >
          <span className="hidden text-[11px] uppercase tracking-[0.25em] md:inline">
            Menu
          </span>
          <ArrowRight
            size={26}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:translate-x-1 md:h-7 md:w-7"
          />
        </button>
      </div>
    </header>
  );
}

export default Navbar;