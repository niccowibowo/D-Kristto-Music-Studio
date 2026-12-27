import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Button from '../components/Button';
import { facilities, galleryImages, studioHighlights } from '../data/content';

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden pb-12 pt-32">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=2000"
            alt="Studio interior"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal/80" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 text-cream md:px-10">
          <div
            className="mb-8 flex items-start justify-between text-[10px] uppercase tracking-[0.3em]"
            data-reveal
          >
            <span>Edition 001 — Jember</span>
            <span className="hidden md:inline">Music Studio</span>
          </div>

          <h1
            className="mb-8 font-serif-display text-6xl leading-[0.9] md:text-9xl"
            data-reveal
          >
            Where Music
            <br />
            Finds Its <em className="italic text-gold">Space.</em>
          </h1>

          <p
            className="mb-10 max-w-xl text-lg opacity-90 md:text-xl"
            data-reveal
          >
            A place to create, explore, and experience music in Jember.
          </p>

          <div className="flex flex-wrap gap-4" data-reveal>
            <Button to="/facilities" variant="outline">
              Explore Our Studio
            </Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div data-reveal>
              <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-orange">
                — Introduction
              </p>
            </div>
            <div className="md:col-span-2" data-reveal>
              <p className="font-serif-display text-3xl leading-[1.1] md:text-5xl">
                D'Krissto Music Studio is a space where musicians can practice,
                create, and grow —{' '}
                <em className="italic text-burgundy">a home for music in Jember.</em>
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-charcoal/10 pt-10 md:grid-cols-4">
            {studioHighlights.map((h, i) => (
              <div key={i} data-reveal>
                <p className="mb-2 text-[10px] uppercase tracking-[0.3em] opacity-50">
                  {h.label}
                </p>
                <p className="font-serif-display text-2xl">{h.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Facilities */}
      <section className="bg-burgundy py-24 text-cream md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div
            className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
            data-reveal
          >
            <div>
              <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold">
                — Featured Facilities
              </p>
              <h2 className="font-serif-display text-4xl leading-[0.95] md:text-6xl">
                Tools for
                <br />
                Your Sound.
              </h2>
            </div>
            <Button to="/facilities" variant="outline">
              View All Facilities
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {facilities.slice(0, 3).map((f, i) => (
              <Link
                key={i}
                to="/facilities"
                className="group block overflow-hidden rounded-sm"
                data-reveal
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={f.img}
                    alt={f.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent" />
                </div>
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <h3 className="font-serif-display text-2xl">{f.name}</h3>
                    <p className="mt-1 text-sm opacity-70">{f.desc}</p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="mt-1 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div
            className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
            data-reveal
          >
            <div>
              <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-orange">
                — Gallery Preview
              </p>
              <h2 className="font-serif-display text-4xl leading-[0.95] md:text-6xl">
                A Glimpse Inside.
              </h2>
            </div>
            <Button to="/gallery" variant="secondary">
              View Full Gallery
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {galleryImages.slice(0, 4).map((img, i) => (
              <div
                key={i}
                className="group aspect-square overflow-hidden rounded-sm"
                data-reveal
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-24 text-cream md:py-32">
        <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
          <p
            className="mb-6 text-[11px] uppercase tracking-[0.3em] text-gold"
            data-reveal
          >
            — Let's Play
          </p>
          <h2
            className="mb-10 font-serif-display text-5xl leading-[0.9] md:text-8xl"
            data-reveal
          >
            Your next session
            <br />
            <em className="italic text-gold">starts here.</em>
          </h2>
          <div className="flex justify-center" data-reveal>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;