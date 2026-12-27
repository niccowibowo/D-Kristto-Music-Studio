import Button from '../components/Button';
import { advantages } from '../data/content';

function Advantages() {
  return (
    <div className="pt-32">
      {/* ─── HEADER ─── */}
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-orange" data-reveal>
            — Advantages
          </p>
          <h1
            className="wordmark text-[clamp(2.8rem,10vw,10rem)] leading-[0.85]"
            data-reveal
          >
            A Better
            <br />
            Space For
            <br />
            Your <em className="italic text-burgundy">Music.</em>
          </h1>
        </div>
      </section>

      {/* ─── LIST ─── */}
      <section className="px-6 pb-24 md:px-10 md:pb-40">
        <div className="mx-auto max-w-7xl">
          {advantages.map((a, i) => (
            <article
              key={a.num}
              className="grid grid-cols-1 gap-6 border-t border-charcoal/10 py-10 md:grid-cols-12 md:gap-10 md:py-16"
            >
              <div className="md:col-span-3" data-reveal>
                <p className="wordmark text-[clamp(3rem,7vw,6rem)] leading-none text-orange">
                  {a.num}
                </p>
              </div>
              <div className="md:col-span-5" data-reveal>
                <h2 className="wordmark text-[clamp(1.8rem,4vw,3.5rem)] leading-[1]">
                  {a.title}
                </h2>
              </div>
              <div className="md:col-span-4" data-reveal>
                <p className="leading-relaxed opacity-70">{a.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── STATEMENT ─── */}
      <section className="bg-charcoal px-6 py-24 text-cream md:px-10 md:py-40">
        <div className="mx-auto max-w-5xl">
          <p
            className="wordmark text-[clamp(2rem,5vw,5rem)] leading-tight"
            data-reveal
          >
            Every detail — from the room to the gear — is here to support{' '}
            <em className="italic text-orange">your music.</em>
          </p>
          <div className="mt-14" data-reveal>
            <Button to="/contact" variant="outline">
              Book a Session
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Advantages;