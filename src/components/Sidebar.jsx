import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { X } from 'lucide-react';

const menuItems = [
  { num: '01', label: 'Home', path: '/' },
  { num: '02', label: 'About Us', path: '/about' },
  { num: '03', label: 'Facilities', path: '/facilities' },
  { num: '04', label: 'Advantages', path: '/advantages' },
  { num: '05', label: 'Gallery', path: '/gallery' },
  { num: '06', label: 'Contact', path: '/contact' },
];

function Sidebar({ open, onClose }) {
  const sidebarRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';

      const tl = gsap.timeline();
      tl.fromTo(
        sidebarRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.7, ease: 'power4.out' }
      ).fromTo(
        itemsRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
        '-=0.35'
      );
    } else {
      document.body.style.overflow = '';
    }
  }, [open]);

  const handleClose = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(sidebarRef.current, { clearProps: 'transform' });
        onClose();
      },
    });
    tl.to(itemsRef.current, {
      y: -40,
      opacity: 0,
      duration: 0.3,
      stagger: 0.04,
      ease: 'power2.in',
    }).to(
      sidebarRef.current,
      { xPercent: 100, duration: 0.5, ease: 'power4.in' },
      '-=0.1'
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
    <>
      {/* Overlay */}
      <div
        onClick={handleClose}
        className={`fixed inset-0 z-40 bg-charcoal/50 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Sidebar panel */}
      <aside
        ref={sidebarRef}
        className="fixed top-0 right-0 z-50 h-full w-full translate-x-full bg-burgundy text-cream md:w-[520px]"
      >
        <div className="flex h-full flex-col p-8 md:p-12">
          <div className="mb-16 flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.3em] opacity-60">
              Menu
            </span>
            <button
              onClick={handleClose}
              className="flex items-center gap-2 transition-opacity hover:opacity-60"
              aria-label="Close menu"
            >
              <span className="text-[11px] uppercase tracking-[0.25em]">
                Close
              </span>
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center">
            {menuItems.map((item, i) => (
              <Link
                key={item.path}
                to={item.path}
                ref={(el) => (itemsRef.current[i] = el)}
                onClick={handleClose}
                className="group flex items-baseline gap-4 border-b border-cream/10 py-3 transition-all hover:border-cream/40 md:py-4"
              >
                <span className="text-xs font-medium tracking-widest text-gold">
                  {item.num}
                </span>
                <span className="font-serif-display text-3xl transition-transform duration-300 group-hover:translate-x-2 md:text-5xl">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-12 space-y-1 text-xs text-cream/60">
            <p>Perum Taman Anggrek D5 No. 27</p>
            <p>Tegal Besar, Jember, Jawa Timur</p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;