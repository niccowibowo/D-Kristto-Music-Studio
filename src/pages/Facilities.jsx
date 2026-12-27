import { ArrowUpRight } from 'lucide-react';
import { facilities } from '../data/content';

function Facilities() {
  return (
    <div className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-24" data-reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-orange">
            — Facilities
          </p>
          <h1 className="mb-8 font-serif-display text-6xl leading-[0.9] md:text-9xl">
            Tools for
            <br />
            the <em className="italic text-burgundy">sound.</em>
          </h1>
          <p className="max-w-2xl text-lg opacity-70 md:text-xl">
            A list of facilities and instruments available at D'Krissto Music
            Studio — editable to match actual studio inventory.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f, i) => (
            <div key={i} className="group" data-reveal>
              <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src={f.img}
                  alt={f.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-sm bg-charcoal/60 px-2 py-1 text-[10px] uppercase tracking-[0.3em] text-cream">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="mb-2 font-serif-display text-2xl">{f.name}</h3>
                  <p className="text-sm leading-relaxed opacity-70">
                    {f.desc}
                  </p>
                </div>
                <ArrowUpRight
                  size={20}
                  className="mt-1 opacity-30 transition-all group-hover:text-orange group-hover:opacity-100"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Facilities;