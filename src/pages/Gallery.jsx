import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ImageReveal from '../components/ImageReveal';
import { galleryImages } from '../data/content';
import { useEffect } from 'react';

const aspectClass = {
  tall: 'aspect-[3/4]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
};

function Gallery() {
  const [openIndex, setOpenIndex] = useState(null);

  const close = () => setOpenIndex(null);
  const prev = () =>
    setOpenIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);
  const next = () =>
    setOpenIndex((i) => (i + 1) % galleryImages.length);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex]);

  return (
    <div className="pt-32">
      {/* ─── HEADER ─── */}
      <section className="px-6 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-[10px] uppercase tracking-[0.3em] text-orange" data-reveal>
            — Gallery
          </p>
          <h1
            className="wordmark text-[clamp(2.8rem,10vw,10rem)] leading-[0.85]"
            data-reveal
          >
            Inside
            <br />
            The <em className="italic text-burgundy">Studio.</em>
          </h1>
          <p className="mt-10 max-w-xl leading-relaxed opacity-70" data-reveal>
            A visual collection — moments, instruments, and the atmosphere at
            D'Krissto Music Studio.
          </p>
        </div>
      </section>

      {/* ─── MASONRY ─── */}
      <section className="px-6 pb-24 md:px-10 md:pb-40">
        <div className="mx-auto max-w-7xl columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          {galleryImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full text-left"
            >
              <ImageReveal
                src={img.src}
                alt={img.alt}
                className={`w-full ${aspectClass[img.aspect] || 'aspect-square'}`}
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-charcoal/0 opacity-0 transition-all duration-300 group-hover:bg-charcoal/30 group-hover:opacity-100">
                <span className="text-[10px] uppercase tracking-[0.3em] text-cream">
                  View
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ─── LIGHTBOX ─── */}
      {openIndex !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/95">
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-6 top-6 text-cream transition-colors hover:text-orange"
          >
            <X size={28} strokeWidth={1.5} />
          </button>
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-4 text-cream transition-colors hover:text-orange md:left-10"
          >
            <ChevronLeft size={36} strokeWidth={1.5} />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-4 text-cream transition-colors hover:text-orange md:right-10"
          >
            <ChevronRight size={36} strokeWidth={1.5} />
          </button>

          <div className="max-h-[85vh] max-w-[90vw]">
            <img
              src={galleryImages[openIndex].src}
              alt={galleryImages[openIndex].alt}
              className="max-h-[85vh] max-w-full object-contain"
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] tracking-[0.2em] text-cream/70">
            {String(openIndex + 1).padStart(2, '0')} /{' '}
            {String(galleryImages.length).padStart(2, '0')}
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;