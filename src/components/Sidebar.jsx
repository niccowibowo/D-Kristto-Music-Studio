import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { gsap } from '../animations';
import {
  animateSidebarOpen,
  animateSidebarClose,
} from '../animations';

const menuItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Advantages', path: '/advantages' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

function Sidebar({ open, onClose }) {
  const overlayRef = useRef(null);
  const itemsRef = useRef([]);
  const bottomRef = useRef(null);
  const prevOpenRef = useRef(false);
  const closingRef = useRef(false);

  // Ensure hidden state before first paint — sidebar never auto-appears
  useLayoutEffect(() => {
    if (overlayRef.current) {
      gsap.set(overlayRef.current, { clipPath: 'inset(0% 0% 0% 100%)' });
    }
    const items = itemsRef.current.filter(Boolean);
    if (items.length) gsap.set(items, { y: 60, opacity: 0 });
    if (bottomRef.current) gsap.set(bottomRef.current, { y: 24, opacity: 0 });
  }, []);

  // Only animate on real state transitions — never on initial render
  useEffect(() => {
    if (open === prevOpenRef.current) return;
    prevOpenRef.current = open;

    if (open) {
      document.body.style.overflow = 'hidden';
      animateSidebarOpen(
        overlayRef.current,
        itemsRef.current.filter(Boolean),
        bottomRef.current
      );
    } else {
      document.body.style.overflow = '';
    }
  }, [open]);

  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    animateSidebarClose(
      overlayRef.current,
      itemsRef.current.filter(Boolean),
      bottomRef.current,
      () => {
        closingRef.current = false;
        onClose();
      }
    );
  };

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
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      className={`fixed inset-0 z-50 bg-cream text-charcoal ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="flex h-full flex-col">
        <nav className="flex flex-1 flex-col justify-center overflow-y-auto px-8 pt-28 pb-8 sm:px-14 md:px-20 lg:px-28">
          <ul className="flex flex-col space-y-1 md:space-y-2">
            {menuItems.map((item, i) => (
              <li key={item.path} className="overflow-hidden">
                <Link
                  ref={(el) => (itemsRef.current[i] = el)}
                  to={item.path}
                  onClick={handleClose}
                  className="wordmark inline-block text-5xl leading-[1.02] transition-colors duration-300 hover:text-burgundy sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          ref={bottomRef}
          className="flex flex-shrink-0 items-center justify-between border-t border-charcoal/10 px-8 py-6 sm:px-14 md:px-20 md:py-8 lg:px-28"
        >
          <div className="flex gap-3">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Youtube, label: 'YouTube' },
              { icon: Facebook, label: 'Facebook' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 transition-colors hover:border-charcoal hover:bg-charcoal hover:text-cream"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <Link
            to="/contact"
            onClick={handleClose}
            className="rounded-full bg-burgundy px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-charcoal md:px-8 md:py-4 md:text-sm"
          >
            Book a Session
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;