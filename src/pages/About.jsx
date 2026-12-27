import ImageReveal from '../components/ImageReveal';
import Button from '../components/Button';

function About() {
  return (
    <div className="pt-32">
      {/* ─── HEADER ─── */}
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-orange" data-reveal>
            — About
          </p>
          <h1
            className="wordmark text-[clamp(3rem,12vw,11rem)] leading-[0.85]"
            data-reveal
          >
            Built Around
            <br />
            The Love
            <br />
            Of <em className="italic text-burgundy">Music.</em>
          </h1>
        </div>
      </section>

      {/* ─── INTRODUCTION ─── */}
      <section className="px-6 pb-24 md:px-10 md:pb-40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="col-span-12 md:col-span-4" data-reveal>
            <ImageReveal
              src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200"
              alt="Studio"
              className="aspect-[3/4] w-full"
            />
          </div>
          <div className="col-span-12 md:col-span-8" data-reveal>
            <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-orange">
              — Introduction
            </p>
            <p className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-tight">
              D'Krissto Music Studio is a place for musicians — from beginners
              to seasoned players — to practice, create, and grow.{' '}
              <em className="italic text-burgundy">
                Located in Jember, East Java.
              </em>
            </p>
            <p className="mt-8 max-w-xl leading-relaxed opacity-70">
              The studio is designed as an intimate, warm space for musical
              exploration — a room to focus, experiment, and simply enjoy
              playing.
            </p>
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY ─── */}
      <section className="bg-charcoal px-6 py-24 text-cream md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <p
            className="mb-10 text-[10px] uppercase tracking-[0.3em] text-orange md:mb-14"
            data-reveal
          >
            — Our Philosophy
          </p>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-16">
            {[
              {
                n: '01',
                title: 'Space',
                desc: 'A room that supports focus and creativity, built around the act of playing.',
              },
              {
                n: '02',
                title: 'Practice',
                desc: 'A place to grow — for individuals and groups alike, at any level.',
              },
              {
                n: '03',
                title: 'Sound',
                desc: 'Instruments, equipment, and atmosphere — tuned for making music.',
              },
            ].map((p, i) => (
              <div key={i} data-reveal>
                <p className="font-serif text-4xl text-orange md:text-5xl">{p.n}</p>
                <h3 className="wordmark mt-6 text-3xl md:text-4xl">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-cream/70">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR SPACE ─── */}
      <section className="px-6 py-24 md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div data-reveal>
              <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-orange">
                — Our Space
              </p>
              <h2 className="wordmark text-[clamp(2.5rem,7vw,6rem)] leading-[0.9]">
                Warm lights,
                <br />
                <em className="italic text-burgundy">quiet focus.</em>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 md:gap-6">
            <ImageReveal
              src="https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1400"
              alt="Drum kit"
              className="col-span-12 aspect-[4/3] md:col-span-7"
            />
            <ImageReveal
              src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1200"
              alt="Amplifier"
              className="col-span-6 aspect-[3/4] md:col-span-5"
            />
            <ImageReveal
              src="https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=1200"
              alt="Guitar"
              className="col-span-6 aspect-[3/4] md:col-span-4"
            />
            <ImageReveal
              src="https://images.unsplash.com/photo-1587731556938-38755b4803a6?w=1400"
              alt="Bass"
              className="col-span-12 aspect-[16/9] md:col-span-8"
            />
          </div>
        </div>
      </section>

      {/* ─── VISION ─── */}
      <section className="bg-burgundy px-6 py-24 text-cream md:px-10 md:py-40">
        <div className="mx-auto max-w-5xl text-center">
          <p
            className="mb-10 text-[10px] uppercase tracking-[0.3em] text-orange"
            data-reveal
          >
            — Our Vision
          </p>
          <p
            className="wordmark text-[clamp(2rem,5vw,5rem)] leading-tight"
            data-reveal
          >
            To be a home for music in Jember —{' '}
            <em className="italic text-orange">
              a space where creativity is nurtured and sound is celebrated.
            </em>
          </p>
          <div className="mt-14" data-reveal>
            <Button to="/facilities" variant="outline">
              Explore the Studio
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;