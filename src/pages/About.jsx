function About() {
  return (
    <div className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-24" data-reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-orange">
            — About Us
          </p>
          <h1 className="font-serif-display text-6xl leading-[0.9] md:text-9xl">
            A studio
            <br />
            for the <em className="italic text-burgundy">curious.</em>
          </h1>
        </div>

        {/* Our Story */}
        <div className="mb-24 grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div data-reveal>
            <img
              src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200"
              alt="Studio atmosphere"
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
          </div>
          <div data-reveal>
            <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-orange">
              — Our Story
            </p>
            <h2 className="mb-6 font-serif-display text-4xl leading-tight md:text-5xl">
              Where music finds its space.
            </h2>
            <div className="space-y-4 text-base leading-relaxed opacity-80 md:text-lg">
              <p>
                D'Krissto Music Studio is a place for musicians — from beginners
                to seasoned players — to practice, create, and grow. Located in
                Jember, East Java, the studio is designed as an intimate, warm
                space for musical exploration.
              </p>
              <p className="opacity-60 italic">
                [Placeholder — feel free to edit with your studio's actual
                story, founding year, and achievements.]
              </p>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="mb-24 grid grid-cols-1 gap-12 md:grid-cols-2">
          <div
            className="rounded-sm bg-burgundy p-10 text-cream md:p-14"
            data-reveal
          >
            <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-gold">
              — Our Vision
            </p>
            <p className="font-serif-display text-3xl leading-tight md:text-4xl">
              To be a home for music in Jember — a space where creativity is
              nurtured and sound is celebrated.
            </p>
          </div>

          <div
            className="rounded-sm border border-charcoal/20 bg-cream p-10 md:p-14"
            data-reveal
          >
            <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-orange">
              — Our Mission
            </p>
            <ul className="space-y-4 text-base md:text-lg">
              <li className="flex gap-4">
                <span className="text-orange">01</span>
                <span>
                  Provide a comfortable, supportive space for music practice.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-orange">02</span>
                <span>Support musicians of all levels and styles.</span>
              </li>
              <li className="flex gap-4">
                <span className="text-orange">03</span>
                <span>
                  Make quality music facilities accessible in Jember.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-orange">04</span>
                <span>
                  Encourage creativity through community and collaboration.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Studio Atmosphere */}
        <div data-reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-orange">
            — Studio Atmosphere
          </p>
          <h2 className="mb-12 font-serif-display text-4xl leading-[0.95] md:text-6xl">
            Warm lights,
            <br />
            quiet focus.
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <img
              src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800"
              alt="Studio atmosphere"
              className="col-span-2 aspect-square rounded-sm object-cover md:col-span-1"
            />
            <img
              src="https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800"
              alt="Studio atmosphere"
              className="aspect-square rounded-sm object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800"
              alt="Studio atmosphere"
              className="aspect-square rounded-sm object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=800"
              alt="Studio atmosphere"
              className="aspect-[4/5] rounded-sm object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1587731556938-38755b4803a6?w=800"
              alt="Studio atmosphere"
              className="aspect-[4/5] rounded-sm object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1545128485-c400e7702796?w=800"
              alt="Studio atmosphere"
              className="aspect-[4/5] rounded-sm object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;