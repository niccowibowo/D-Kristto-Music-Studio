import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';

function Navbar({ onMenuOpen }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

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
      <div
        className={`flex items-center justify-between px-6 md:px-10 py-5 ${textColor} transition-colors duration-500`}
      >
        <Link to="/" className="flex items-baseline gap-3 group">
          <span className="font-serif-display text-2xl md:text-3xl tracking-tight">
            D'Krissto
          </span>
          <span className="hidden sm:inline text-[10px] tracking-[0.3em] font-medium uppercase opacity-70 group-hover:opacity-100 transition-opacity">
            Music Studio — Jember
          </span>
        </Link>

        <button
          onClick={onMenuOpen}
          className="group flex items-center gap-2 hover:opacity-70 transition-opacity"
          aria-label="Open menu"
        >
          <span className="text-[11px] tracking-[0.25em] uppercase hidden md:inline">
            Menu
          </span>
          <Menu size={22} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;