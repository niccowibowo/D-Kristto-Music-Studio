import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/Button';

function Contact() {
  return (
    <div className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16" data-reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-orange">
            — Contact &amp; Location
          </p>
          <h1 className="mb-8 font-serif-display text-6xl leading-[0.9] md:text-9xl">
            Let's make
            <br />
            <em className="italic text-burgundy">music together.</em>
          </h1>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Info */}
          <div className="space-y-8" data-reveal>
            <div className="border-b border-charcoal/10 pb-6">
              <div className="flex items-start gap-4">
                <MapPin size={20} className="mt-1 flex-shrink-0 text-orange" />
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                    Address
                  </p>
                  <p className="font-serif-display text-xl leading-tight md:text-2xl">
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

            <div className="border-b border-charcoal/10 pb-6">
              <div className="flex items-start gap-4">
                <Phone size={20} className="mt-1 flex-shrink-0 text-orange" />
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                    WhatsApp
                  </p>
                  <p className="font-serif-display text-xl md:text-2xl">
                    +62 8XX-XXXX-XXXX
                  </p>
                  <p className="mt-1 text-xs opacity-60">
                    (placeholder — replace with actual number)
                  </p>
                </div>
              </div>
            </div>

            <div className="border-b border-charcoal/10 pb-6">
              <div className="flex items-start gap-4">
                <Mail size={20} className="mt-1 flex-shrink-0 text-orange" />
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                    Email
                  </p>
                  <p className="font-serif-display text-xl md:text-2xl">
                    hello@dkrissto.studio
                  </p>
                  <p className="mt-1 text-xs opacity-60">(placeholder)</p>
                </div>
              </div>
            </div>

            <div className="pb-6">
              <div className="flex items-start gap-4">
                <Clock size={20} className="mt-1 flex-shrink-0 text-orange" />
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                    Hours
                  </p>
                  <p className="font-serif-display text-xl md:text-2xl">
                    Mon – Sun, 09:00 – 22:00
                  </p>
                  <p className="mt-1 text-xs opacity-60">(placeholder)</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button href="https://wa.me/6281234567890" variant="primary">
                Chat on WhatsApp
              </Button>
              <Button
                href="https://www.google.com/maps/search/?api=1&query=Perum+Taman+Anggrek+D5+No.+27+Tegal+Besar+Kaliwates+Jember"
                variant="secondary"
              >
                Open in Google Maps
              </Button>
            </div>
          </div>

          {/* Map */}
          <div
            className="aspect-square overflow-hidden rounded-sm lg:aspect-auto"
            data-reveal
          >
            <iframe
              src="https://www.google.com/maps?q=Perum%20Taman%20Anggrek%20D5%20No.%2027%20Tegal%20Besar%20Kaliwates%20Jember&output=embed"
              className="h-full min-h-[400px] w-full border-0"
              title="D'Krissto Music Studio Location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;