import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

/**
 * Minimal navbar — logo on the left, single arrow/close toggle on the right.
 * No announcement bar, no tagline, no "Welcome" text, no extra decoration.
 *
 * @param {Object}   props
 * @param {boolean}  props.isMenuOpen  - controlled by Layout
 * @param {() => void} props.onOpen    - called when arrow is clicked
 * @param {() => void} props.onClose   - called when X is clicked
 */
function Navbar({ isMenuOpen, onOpen, onClose }) {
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

  // Text colour logic:
  // - menu open  -> charcoal (sidebar background is cream)
  // - on hero    -> cream (dark image behind)
  // - scrolled / other pages -> charcoal
  const darkText = !isHome || pastHero;
  const textColor = isMenuOpen || darkText ? 'text-charcoal' : 'text-cream';
  const showBg = !isMenuOpen && (!isHome || scrolled);

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isMenuOpen ? 'z-[60]' : 'z-40'
      } ${showBg ? 'bg-cream/80 backdrop-blur-md' : ''}`}
    >
      <div
        className={`flex items-center justify-between px-6 py-6 md:px-10 md:py-8 ${textColor} transition-colors duration-500`}
      >
        {/* Logo — only identity element on the navbar */}
        <Link
          to="/"
          className="group"
          onClick={() => {
            if (isMenuOpen) onClose();
          }}
        >
          <span className="font-serif-display text-2xl tracking-tight md:text-3xl">
            D'Krissto
          </span>
        </Link>

        {/* Arrow → becomes X while the sidebar is open */}
        <button
          onClick={isMenuOpen ? onClose : onOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="group flex items-center justify-center transition-opacity hover:opacity-60"
        >
          {isMenuOpen ? (
            <X
              size={30}
              strokeWidth={1.25}
              className="md:h-9 md:w-9"
            />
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