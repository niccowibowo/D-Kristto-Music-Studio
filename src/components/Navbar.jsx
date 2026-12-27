import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

function Navbar({ isMenuOpen, onOpen, onClose }) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [pastHero, setPastHero] = useState(!isHome);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (isHome) {
        setPastHero(window.scrollY > window.innerHeight * 0.8);
      } else {
        setPastHero(true);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const darkText = !isHome || pastHero;
  const textColor = isMenuOpen || darkText ? 'text-charcoal' : 'text-cream';
  const showBg = !isMenuOpen && (!isHome || scrolled);

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isMenuOpen ? 'z-[60]' : 'z-40'
      } ${showBg ? 'bg-cream/70 backdrop-blur-md' : ''}`}
    >
      <div
        className={`flex items-center justify-between px-6 py-6 md:px-10 md:py-8 ${textColor} transition-colors duration-500`}
      >
        <Link
          to="/"
          onClick={() => isMenuOpen && onClose()}
          className="wordmark text-2xl tracking-tight md:text-3xl"
        >
          D'Krissto
        </Link>

        <button
          onClick={isMenuOpen ? onClose : onOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="group flex items-center justify-center transition-opacity hover:opacity-60"
        >
          {isMenuOpen ? (
            <X size={30} strokeWidth={1.25} className="md:h-9 md:w-9" />
          ) : (
            <ArrowRight
              size={30}
              strokeWidth={1.25}
              className="transition-transform duration-300 group-hover:translate-x-1 md:h-9 md:w-9"
            />
          )}
        </button>
      </div>
    </header>
  );
}

export default Navbar;