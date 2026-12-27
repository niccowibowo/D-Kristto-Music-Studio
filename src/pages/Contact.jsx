import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/Button';

function Contact() {
  return (
    <div className="pt-32">
      {/* ─── HEADER ─── */}
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-orange" data-reveal>
            — Contact
          </p>
          <h1
            className="wordmark text-[clamp(2.8rem,10vw,10rem)] leading-[0.85]"
            data-reveal
          >
            Let's Make
            <br />
            Music <em className="italic text-burgundy">Together.</em>
          </h1>
        </div>
      </section>

      {/* ─── INFO GRID ─── */}
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          {/* Left: contact info */}
          <div className="col-span-12 md:col-span-5">
            <div className="space-y-10">
              <div data-reveal>
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="mt-1 flex-shrink-0 text-orange" />
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                      Address
                    </p>
                    <p className="wordmark text-2xl leading-tight">
                      D'Krissto Music Studio
                    </p>
                    <p className="mt-2 leading-relaxed opacity-80">
                      Perum Taman Anggrek D5 No. 27
                      <br />
                      Tegal Besar, Kecamatan Kaliwates
                      <br />
                      Kabupaten Jember, Jawa Timur
                    </p>
                  </div>
                </div>
              </div>

              <div data-reveal>
                <div className="flex items-start gap-4">
                  <Phone size={18} className="mt-1 flex-shrink-0 text-orange" />
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                      WhatsApp
                    </p>
                    <p className="wordmark text-2xl">+62 8XX-XXXX-XXXX</p>
                    <p className="mt-1 text-xs opacity-50">(placeholder)</p>
                  </div>
                </div>
              </div>

              <div data-reveal>
                <div className="flex items-start gap-4">
                  <Mail size={18} className="mt-1 flex-shrink-0 text-orange" />
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                      Email
                    </p>
                    <p className="wordmark text-2xl">hello@dkrissto.studio</p>
                    <p className="mt-1 text-xs opacity-50">(placeholder)</p>
                  </div>
                </div>
              </div>

              <div data-reveal>
                <div className="flex items-start gap-4">
                  <Clock size={18} className="mt-1 flex-shrink-0 text-orange" />
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                      Hours
                    </p>
                    <p className="wordmark text-2xl">Mon – Sun, 09:00 – 22:00</p>
                    <p className="mt-1 text-xs opacity-50">(placeholder)</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4" data-reveal>
                <Button href="https://wa.me/6281234567890" variant="primary">
                  Chat on WhatsApp
                </Button>
                <Button
                  href="https://www.google.com/maps/search/?api=1&query=Perum+Taman+Anggrek+D5+No.+27+Tegal+Besar+Kaliwates+Jember"
                  variant="ghost"
                >
                  Open in Google Maps
                </Button>
              </div>
            </div>
          </div>

          {/* Right: map */}
          <div className="col-span-12 md:col-span-7" data-reveal>
            <div className="aspect-[4/3] w-full overflow-hidden md:aspect-[4/5]">
              <iframe
                src="https://www.google.com/maps?q=Perum%20Taman%20Anggrek%20D5%20No.%2027%20Tegal%20Besar%20Kaliwates%20Jember&output=embed"
                className="h-full w-full border-0"
                title="D'Krissto Music Studio Location"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-burgundy px-6 py-24 text-cream md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <p className="mb-10 text-[10px] uppercase tracking-[0.3em] text-orange" data-reveal>
            — Let's Play
          </p>
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <h2
              className="wordmark text-[clamp(2.5rem,8vw,8rem)] leading-[0.9]"
              data-reveal
            >
              The studio
              <br />
              is <em className="italic text-orange">waiting.</em>
            </h2>
            <Button href="https://wa.me/6281234567890" variant="outline" className="self-start md:self-end">
              Book a Session
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;