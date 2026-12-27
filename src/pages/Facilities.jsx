import { Link } from 'react-router-dom';
import ImageReveal from '../components/ImageReveal';
import { facilities } from '../data/content';

function Facilities() {
  return (
    <div className="pt-32">
      {/* ─── HEADER ─── */}
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-orange" data-reveal>
            — Facilities
          </p>
          <h1
            className="wordmark text-[clamp(2.8rem,10vw,10rem)] leading-[0.85]"
            data-reveal
          >
            Everything
            <br />
            You Need To
            <br />
            Make <em className="italic text-burgundy">Music.</em>
          </h1>
        </div>
      </section>

      {/* ─── CATALOG ─── */}
      <section className="px-6 pb-24 md:px-10 md:pb-40">
        <div className="mx-auto max-w-7xl">
          {facilities.map((f, i) => {
            const isLeft = i % 2 === 0;
            return (
              <article
                key={f.name}
                className="border-t border-charcoal/10 py-10 md:py-16"
              >
                <div
                  className={`grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10 ${
                    isLeft ? '' : 'md:[&>*:first-child]:order-2'
                  }`}
                >
                  {/* Image */}
                  <div className="col-span-12 md:col-span-6">
                    <ImageReveal
                      src={f.img}
                      alt={f.name}
                      className="aspect-[4/3] w-full"
                    />
                  </div>

                  {/* Meta */}
                  <div className="col-span-12 flex flex-col justify-center md:col-span-6">
                    <p
                      className="mb-4 text-[10px] uppercase tracking-[0.3em] text-orange"
                      data-reveal
                    >
                      {String(i + 1).padStart(2, '0')} / {String(facilities.length).padStart(2, '0')}
                    </p>
                    <h2
                      className="wordmark text-[clamp(2rem,4vw,4rem)] leading-[0.95]"
                      data-reveal
                    >
                      {f.name}
                    </h2>
                    <p
                      className="mt-4 max-w-md leading-relaxed opacity-70"
                      data-reveal
                    >
                      {f.desc}
                    </p>
                    <div className="mt-8" data-reveal>
                      <Link
                        to="/contact"
                        className="group inline-flex items-center gap-2 border-b border-charcoal pb-1 text-xs uppercase tracking-[0.2em] transition-colors hover:border-burgundy hover:text-burgundy"
                      >
                        Book a Session
                        <span className="inline-block transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ─── NOTE ─── */}
      <section className="bg-cream px-6 pb-24 md:px-10 md:pb-40">
        <div className="mx-auto max-w-7xl border-t border-charcoal/10 pt-10 md:pt-16">
          <p className="max-w-xl text-sm italic opacity-60" data-reveal>
            Note: Facilities listed here are a starting point — please update
            with your studio's actual inventory as it becomes available.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Facilities;