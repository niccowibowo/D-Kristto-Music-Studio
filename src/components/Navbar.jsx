import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

function Navbar({ onMenuOpen, menuOpen = false }) {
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

  // When sidebar is open the navbar is hidden behind it — text stays cream
  const useDarkText = !isHome || pastHero;
  const textColor = menuOpen
    ? 'text-cream'
    : useDarkText
    ? 'text-charcoal'
    : 'text-cream';
  const showBg = !menuOpen && (!isHome || scrolled);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        showBg ? 'bg-cream/80 backdrop-blur-md' : ''
      }`}
    >
      <div
        className={`flex items-center justify-between px-6 py-6 md:px-10 md:py-8 ${textColor} transition-colors duration-500`}
      >
        {/* Logo */}
        <Link to="/" className="group">
          <span className="font-serif-display text-2xl tracking-tight md:text-3xl">
            D'Krissto
          </span>
        </Link>

        {/* Arrow / Close toggle */}
        <button
          onClick={onMenuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="group flex items-center justify-center transition-opacity hover:opacity-70"
        >
          {menuOpen ? (
            <X
              size={32}
              strokeWidth={1.25}
              className="md:h-10 md:w-10"
            />
          ) : (
            <ArrowRight
              size={32}
              strokeWidth={1.25}
              className="transition-transform duration-300 group-hover:translate-x-1 md:h-10 md:w-10"
            />
          )}
        </button>
      </div>
    </header>
  );
}

export default Navbar;