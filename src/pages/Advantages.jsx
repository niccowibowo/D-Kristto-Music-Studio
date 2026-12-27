import { advantages } from '../data/content';

function Advantages() {
  return (
    <div className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-24" data-reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-orange">
            — Advantages
          </p>
          <h1 className="font-serif-display text-6xl leading-[0.9] md:text-9xl">
            Why
            <br />
            <em className="italic text-burgundy">D'Krissto.</em>
          </h1>
        </div>

        <div className="divide-y divide-charcoal/10">
          {advantages.map((a, i) => (
            <div
              key={i}
              className="grid grid-cols-1 items-start gap-6 py-10 md:grid-cols-12 md:py-14"
              data-reveal
            >
              <div className="md:col-span-2">
                <p className="font-serif-display text-4xl text-orange md:text-5xl">
                  {a.num}
                </p>
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif-display text-3xl md:text-4xl">
                  {a.title}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-base leading-relaxed opacity-70 md:text-lg">
                  {a.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-24 rounded-sm bg-burgundy p-10 text-cream md:p-20"
          data-reveal
        >
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-gold">
            — Summary
          </p>
          <p className="max-w-4xl font-serif-display text-3xl leading-tight md:text-5xl">
            Every detail — from the room to the gear — is here to support your{' '}
            <em className="italic text-gold">music.</em>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Advantages;