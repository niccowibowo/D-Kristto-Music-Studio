import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ImageReveal from '../components/ImageReveal';
import Marquee from '../components/Marquee';
import { facilities } from '../data/content';

function Home() {
  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen overflow-hidden bg-charcoal text-cream">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=2000"
            alt="Studio interior"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col px-6 pt-32 md:px-10 md:pt-40">
          {/* Meta row */}
          <div
            className="flex items-start justify-between text-[10px] uppercase tracking-[0.3em] md:text-[11px]"
            data-reveal
          >
            <span>01 — Music Studio</span>
            <span className="text-right">
              Jember
              <br />
              East Java
            </span>
          </div>

          {/* Oversized headline */}
          <h1
            className="wordmark mt-12 text-[clamp(3.5rem,15vw,15rem)] leading-[0.85] md:mt-20"
            data-reveal
          >
            Where
            <br />
            Music Finds
            <br />
            Its <em className="italic text-orange">Space.</em>
          </h1>

          {/* Bottom row */}
          <div
            className="mt-auto flex flex-col gap-8 pb-10 pt-16 md:flex-row md:items-end md:justify-between md:pb-16"
            data-reveal
          >
            <p className="max-w-sm text-sm leading-relaxed opacity-80 md:text-base">
              A place to practice, explore, and experience the joy of making
              music in Jember.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to="/facilities" variant="outline">
                Explore The Studio
              </Button>
              <Button to="/contact" variant="light">
                Book a Session
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <section className="border-y border-charcoal/10 bg-cream py-6 text-charcoal md:py-10">
        <Marquee items={['Practice', 'Create', 'Explore', 'Repeat']} />
      </section>

      {/* ─── INTRODUCTION ─── */}
      <section className="bg-cream px-6 py-24 md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <p
            className="mb-10 text-[10px] uppercase tracking-[0.3em] text-orange md:mb-14"
            data-reveal
          >
            — Introduction
          </p>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
            <h2
              className="wordmark col-span-12 text-[clamp(2.5rem,7vw,7rem)] leading-[0.95] md:col-span-8"
              data-reveal
            >
              More Than Just
              <br />
              A Place To
              <br />
              <em className="italic text-burgundy">Play Music.</em>
            </h2>

            <div className="col-span-12 md:col-span-4" data-reveal>
              <p className="text-base leading-relaxed opacity-80 md:text-lg">
                D'Krissto Music Studio is a space to practice, explore, and
                experience the joy of making music.
              </p>
              <div className="mt-8">
                <Button to="/about" variant="ghost">
                  About the Studio
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED — Inside The Studio ─── */}
      <section className="bg-charcoal px-6 py-24 text-cream md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
            <div data-reveal>
              <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-orange">
                — Featured
              </p>
              <h2 className="wordmark text-[clamp(2.5rem,8vw,8rem)] leading-[0.9]">
                Inside
                <br />
                The <em className="italic text-orange">Studio.</em>
              </h2>
            </div>
            <Button to="/facilities" variant="outline" className="self-start md:self-end">
              View All Facilities
            </Button>
          </div>

          {/* Asymmetric image grid */}
          <div className="grid grid-cols-12 gap-4 md:gap-6">
            <ImageReveal
              src={facilities[0].img}
              alt={facilities[0].name}
              className="col-span-12 aspect-[4/3] md:col-span-7 md:aspect-[5/4]"
            />
            <ImageReveal
              src={facilities[1].img}
              alt={facilities[1].name}
              className="col-span-6 aspect-[3/4] md:col-span-5"
            />
            <ImageReveal
              src={facilities[2].img}
              alt={facilities[2].name}
              className="col-span-6 aspect-[3/4] md:col-span-4"
            />
            <div
              className="col-span-12 flex flex-col justify-end md:col-span-8"
              data-reveal
            >
              <p className="mb-4 max-w-lg font-serif text-2xl leading-tight md:text-3xl">
                Instruments, equipment, and space —{' '}
                <em className="italic text-orange">ready for your next session.</em>
              </p>
              <p className="text-sm uppercase tracking-[0.2em] text-cream/50">
                Studio · Practice Room · Gear
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PULL QUOTE ─── */}
      <section className="bg-cream px-6 py-24 md:px-10 md:py-40">
        <div className="mx-auto max-w-5xl text-center">
          <p
            className="wordmark text-[clamp(2rem,5vw,5rem)] leading-tight"
            data-reveal
          >
            “A warm space where{' '}
            <em className="italic text-burgundy">music finds its place.”</em>
          </p>
          <p
            className="mt-8 text-[10px] uppercase tracking-[0.3em] opacity-50"
            data-reveal
          >
            — D'Krissto Music Studio
          </p>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-charcoal px-6 py-24 text-cream md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <p
            className="mb-10 text-[10px] uppercase tracking-[0.3em] text-orange md:mb-14"
            data-reveal
          >
            — Ready to play
          </p>
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <h2
              className="wordmark text-[clamp(2.5rem,8vw,8rem)] leading-[0.9]"
              data-reveal
            >
              Your next
              <br />
              session <em className="italic text-orange">starts here.</em>
            </h2>
            <Button to="/contact" variant="outline" className="self-start md:self-end">
              Book a Session
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;