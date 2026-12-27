import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  animateSidebarOpen,
  animateSidebarClose,
} from '../animations';

const menuItems = [
  { label: 'Home',       path: '/' },
  { label: 'About',      path: '/about' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Advantages', path: '/advantages' },
  { label: 'Gallery',    path: '/gallery' },
  { label: 'Contact',    path: '/contact' },
];

function Sidebar({ open, onClose }) {
  const overlayRef = useRef(null);
  const itemsRef = useRef([]);
  const closingRef = useRef(false);

  // Lock body scroll while open
  useEffect(() => {
    if (open) {
      closingRef.current = false;
      document.body.style.overflow = 'hidden';
      animateSidebarOpen(overlayRef.current, itemsRef.current);
    } else {
      document.body.style.overflow = '';
    }
  }, [open]);

  // Close flow — runs reverse animation, then notifies parent
  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    animateSidebarClose(overlayRef.current, itemsRef.current, () => {
      closingRef.current = false;
      onClose();
    });
  };

  // Escape to close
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
      className={`fixed inset-0 z-50 bg-cream text-charcoal ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!open}
    >
      <nav className="flex h-full flex-col justify-center px-6 md:px-16 lg:px-24">
        <ul className="flex flex-col">
          {menuItems.map((item, i) => (
            <li key={item.path} className="overflow-hidden">
              <Link
                ref={(el) => (itemsRef.current[i] = el)}
                to={item.path}
                onClick={handleClose}
                className="group inline-block py-1 font-serif-display text-5xl leading-[1.05] transition-colors hover:text-burgundy sm:text-6xl md:py-2 md:text-7xl lg:text-8xl"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;