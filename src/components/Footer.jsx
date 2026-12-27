import { Link } from 'react-router-dom';
import { Instagram, Youtube, Facebook } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="mb-4 inline-block">
              <span className="font-serif-display text-3xl">D'Krissto</span>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] opacity-60">
                Music Studio — Jember
              </p>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed opacity-70">
              A place to create, explore, and experience music in Jember.
            </p>
            <div className="mt-6 space-y-1 text-sm opacity-70">
              <p>Perum Taman Anggrek D5 No. 27</p>
              <p>Tegal Besar, Kecamatan Kaliwates</p>
              <p>Kabupaten Jember, Jawa Timur</p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] uppercase tracking-[0.25em] text-gold">
              Navigate
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-gold">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-gold">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/facilities"
                  className="transition-colors hover:text-gold"
                >
                  Facilities
                </Link>
              </li>
              <li>
                <Link
                  to="/advantages"
                  className="transition-colors hover:text-gold"
                >
                  Advantages
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="transition-colors hover:text-gold"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-gold"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] uppercase tracking-[0.25em] text-gold">
              Contact
            </h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>WhatsApp: +62 8XX-XXXX-XXXX</li>
              <li>hello@dkrissto.studio</li>
              <li>Mon – Sun, 09:00 – 22:00</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-gold hover:text-gold"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs opacity-50 md:flex-row">
          <p>
            © {new Date().getFullYear()} D'Krissto Music Studio. All rights
            reserved.
          </p>
          <p className="uppercase tracking-widest">
            Made for Music &amp; Creativity
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;