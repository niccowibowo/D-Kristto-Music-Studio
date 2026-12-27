import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook } from 'lucide-react';
import gsap from 'gsap';

const menuItems = [
  { label: 'Home',       path: '/' },
  { label: 'About',      path: '/about' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Advantages', path: '/advantages' },
  { label: 'Gallery',    path: '/gallery' },
  { label: 'Contact',    path: '/contact' },
];

/**
 * Fullscreen navigation overlay.
 *
 * Guarantees:
 * - Always starts closed (xPercent: 100) before first paint.
 * - Never auto-opens on mount / refresh — animation only runs on
 *   `open` transitions, not on initial render.
 * - Close plays the exact reverse timeline.
 *
 * @param {Object}     props
 * @param {boolean}    props.open
 * @param {() => void} props.onClose
 */
function Sidebar({ open, onClose }) {
  const overlayRef = useRef(null);
  const itemsRef = useRef([]);
  const bottomRef = useRef(null);
  const prevOpenRef = useRef(false);
  const tlRef = useRef(null);

  // 1. Initial hidden state — applied before the browser paints,
  //    so the sidebar is never visible on first render / refresh.
  useLayoutEffect(() => {
    if (overlayRef.current) {
      gsap.set(overlayRef.current, { xPercent: 100 });
    }
    const items = itemsRef.current.filter(Boolean);
    if (items.length) {
      gsap.set(items, { y: 60, opacity: 0 });
    }
    if (bottomRef.current) {
      gsap.set(bottomRef.current, { y: 24, opacity: 0 });
    }
  }, []);

  // 2. Open / close animation — only runs on real state transitions.
  //    On initial mount `open` is false and `prevOpenRef` is false,
  //    so the effect exits early: no auto-open possible.
  useEffect(() => {
    const overlay = overlayRef.current;
    const items = itemsRef.current.filter(Boolean);
    const bottom = bottomRef.current;
    if (!overlay) return;

    if (open === prevOpenRef.current) return;
    prevOpenRef.current = open;

    if (tlRef.current) tlRef.current.kill();

    if (open) {
      document.body.style.overflow = 'hidden';

      const tl = gsap.timeline();
      // Fullscreen slide-in from right to left
      tl.to(overlay, {
        xPercent: 0,
        duration: 0.9,
        ease: 'power4.out',
      })
        // Staggered serif menu items — fade + lift
        .to(
          items,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        // Socials + CTA fade up last
        .to(
          bottom,
          { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
          '-=0.35'
        );

      tlRef.current = tl;
    } else {
      document.body.style.overflow = '';

      // Reverse motion: bottom → items → overlay
      const tl = gsap.timeline();
      tl.to(bottom, {
        y: 24,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
      })
        .to(
          items,
          {
            y: 40,
            opacity: 0,
            duration: 0.3,
            stagger: 0.04,
            ease: 'power2.in',
          },
          '-=0.15'
        )
        .to(
          overlay,
          {
            xPercent: 100,
            duration: 0.7,
            ease: 'power4.in',
          },
          '-=0.15'
        );

      tlRef.current = tl;
    }
  }, [open]);

  // 3. Escape closes the menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // 4. Cleanup on unmount
  useEffect(() => {
    return () => {
      if (tlRef.current) tlRef.current.kill();
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <aside
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      className={`fixed inset-0 z-50 bg-cream text-charcoal will-change-transform ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Menu — left-aligned, large serif, generous whitespace */}
      <div className="flex h-full flex-col">
        <nav className="flex flex-1 flex-col justify-center overflow-y-auto px-8 py-28 sm:px-14 md:px-20 md:py-32 lg:px-28">
          <ul className="flex flex-col space-y-2 md:space-y-3">
            {menuItems.map((item, i) => (
              <li key={item.path} className="overflow-hidden">
                <Link
                  ref={(el) => (itemsRef.current[i] = el)}
                  to={item.path}
                  onClick={onClose}
                  className="inline-block font-serif-display text-5xl leading-[1.05] transition-colors duration-300 hover:text-burgundy sm:text-6xl md:text-7xl lg:text-8xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom bar — socials + CTA */}
        <div
          ref={bottomRef}
          className="flex flex-shrink-0 items-center justify-between border-t border-charcoal/10 px-8 py-6 sm:px-14 md:px-20 md:py-8 lg:px-28"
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
            onClick={onClose}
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