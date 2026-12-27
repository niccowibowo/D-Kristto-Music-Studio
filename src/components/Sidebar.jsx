import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, Instagram, Youtube, Facebook } from 'lucide-react';
import {
  gsap,
  animateSidebarOpen,
  animateSidebarClose,
} from '../animations';

const menuItems = [
  { num: '01', label: 'Home', path: '/' },
  { num: '02', label: 'About', path: '/about' },
  { num: '03', label: 'Facilities', path: '/facilities' },
  { num: '04', label: 'Advantages', path: '/advantages' },
  { num: '05', label: 'Gallery', path: '/gallery' },
  { num: '06', label: 'Contact', path: '/contact' },
];

function Sidebar({ open, onClose }) {
  const overlayRef = useRef(null);
  const headerRef = useRef(null);
  const itemsRef = useRef([]);
  const graphicRef = useRef(null);
  const bottomRef = useRef(null);
  const closingRef = useRef(false);

  // Establish hidden state before first paint (no flash)
  useLayoutEffect(() => {
    if (overlayRef.current) {
      gsap.set(overlayRef.current, {
        clipPath: 'inset(0% 0% 0% 100%)',
      });
    }
  }, []);

  // Trigger open animation when `open` becomes true
  useEffect(() => {
    if (open) {
      closingRef.current = false;
      document.body.style.overflow = 'hidden';
      animateSidebarOpen({
        overlay: overlayRef.current,
        header: headerRef.current,
        items: itemsRef.current,
        graphic: graphicRef.current,
        bottom: bottomRef.current,
      });
    } else {
      document.body.style.overflow = '';
    }
  }, [open]);

  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    animateSidebarClose({
      overlay: overlayRef.current,
      header: headerRef.current,
      items: itemsRef.current,
      graphic: graphicRef.current,
      bottom: bottomRef.current,
      onComplete: () => {
        closingRef.current = false;
        onClose();
      },
    });
  };

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <aside
      ref={overlayRef}
      className={`fixed inset-0 z-50 overflow-hidden bg-cream text-charcoal ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Abstract background graphic — geometric chevrons */}
      <div
        ref={graphicRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden opacity-20 md:w-2/3 md:opacity-100"
      >
        <svg
          viewBox="0 0 800 800"
          preserveAspectRatio="xMaxYMid slice"
          className="h-full w-full"
        >
          {/* Shadow layer */}
          <path
            d="M 150 100 L 700 400 L 150 700 L 250 700 L 800 400 L 250 100 Z"
            fill="#54232D"
            opacity="0.15"
            transform="translate(24, 24)"
          />
          {/* Main burgundy chevron */}
          <path
            d="M 150 100 L 700 400 L 150 700 L 250 700 L 800 400 L 250 100 Z"
            fill="#54232D"
          />
          {/* Orange chevron */}
          <path
            d="M 50 200 L 550 400 L 50 600 L 150 600 L 650 400 L 150 200 Z"
            fill="#C87543"
            opacity="0.95"
          />
          {/* Gold chevron */}
          <path
            d="M -30 300 L 400 400 L -30 500 L 70 500 L 500 400 L 70 300 Z"
            fill="#C5A46D"
            opacity="0.9"
          />
          {/* Accent circles */}
          <circle cx="680" cy="140" r="52" fill="#C87543" opacity="0.45" />
          <circle cx="720" cy="660" r="72" fill="#C5A46D" opacity="0.45" />
        </svg>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex h-full flex-col p-6 md:p-12">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-10 flex items-center justify-between md:mb-16"
        >
          <Link to="/" onClick={handleClose} className="group">
            <span className="font-serif-display text-2xl tracking-tight md:text-3xl">
              D'Krissto
            </span>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.3em] opacity-60">
              Music Studio — Jember
            </p>
          </Link>

          <button
            onClick={handleClose}
            aria-label="Close menu"
            className="group flex items-center gap-2 transition-opacity hover:opacity-60"
          >
            <span className="hidden text-[11px] uppercase tracking-[0.25em] md:inline">
              Close
            </span>
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* Menu list */}
        <nav className="flex flex-1 flex-col justify-center">
          {menuItems.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              ref={(el) => (itemsRef.current[i] = el)}
              onClick={handleClose}
              className="group flex items-baseline gap-4 border-b border-charcoal/10 py-3 transition-colors hover:border-charcoal/30 md:gap-6 md:py-4"
            >
              <span className="text-xs font-medium tracking-widest text-orange md:text-sm">
                {item.num}
              </span>
              <span className="font-serif-display text-4xl leading-[0.95] transition-all duration-300 group-hover:translate-x-2 group-hover:text-burgundy md:text-7xl">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Bottom: socials + CTA */}
        <div
          ref={bottomRef}
          className="mt-8 flex flex-col gap-6 md:mt-12 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-cream"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-cream"
            >
              <Youtube size={16} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-cream"
            >
              <Facebook size={16} />
            </a>
          </div>

          <Link
            to="/contact"
            onClick={handleClose}
            className="inline-flex items-center justify-center rounded-full bg-burgundy px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal md:px-8 md:py-4 md:text-sm"
          >
            Book Your Session
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;