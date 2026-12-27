import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Advantages', path: '/advantages' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

function Footer() {
  return (
    <footer className="bg-burgundy text-cream">
      {/* Big headline + CTA */}
      <section className="border-b border-cream/10 px-6 py-20 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-cream/50">
            — Next Step
          </p>
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <h2 className="wordmark text-[clamp(3.5rem,11vw,10rem)] leading-[0.9]">
              See You
              <br />
              At The
              <br />
              <em className="italic text-orange">Studio.</em>
            </h2>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-cream px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-burgundy transition-colors hover:bg-orange hover:text-cream md:px-10 md:py-5 md:text-sm"
            >
              Book a Session
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Meta grid */}
      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="wordmark text-3xl">
              D'Krissto
            </Link>
            <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-cream/50">
              Music Studio — Jember
            </p>
          </div>

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-cream/50">
              Address
            </p>
            <p className="text-sm leading-relaxed">
              Perum Taman Anggrek D5 No. 27
              <br />
              Tegal Besar, Kaliwates
              <br />
              Jember, Jawa Timur
            </p>
          </div>

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-cream/50">
              Navigate
            </p>
            <ul className="space-y-1.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="transition-colors hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-cream/50">
              Contact
            </p>
            <ul className="space-y-1.5 text-sm">
              <li>+62 8XX-XXXX-XXXX</li>
              <li>hello@dkrissto.studio</li>
              <li className="text-cream/50">Mon – Sun, 09:00 – 22:00</li>
            </ul>
            <div className="mt-5 flex gap-2">
              {[Instagram, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-orange hover:text-orange"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Copyright */}
      <div className="border-t border-cream/10 px-6 py-6 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-[11px] text-cream/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} D'Krissto Music Studio. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">Made for Music & Creativity</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;