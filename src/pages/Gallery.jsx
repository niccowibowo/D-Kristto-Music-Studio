import { useState } from 'react';
import Lightbox from '../components/Lightbox';
import { galleryImages } from '../data/content';

function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <div className="pb-24 pt-32">
      <section className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16" data-reveal>
          <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-orange">
            — Gallery
          </p>
          <h1 className="mb-8 font-serif-display text-6xl leading-[0.9] md:text-9xl">
            Inside the
            <br />
            <em className="italic text-burgundy">studio.</em>
          </h1>
          <p className="max-w-2xl text-lg opacity-70 md:text-xl">
            A visual collection of moments, instruments, and the atmosphere at
            D'Krissto Music Studio.
          </p>
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="group cursor-pointer break-inside-avoid overflow-hidden rounded-sm"
              onClick={() => setLightboxIndex(i)}
              data-reveal
            >
              <div className="relative overflow-hidden">
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/30">
                  <span className="text-xs uppercase tracking-[0.3em] text-cream opacity-0 transition-opacity group-hover:opacity-100">
                    View
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex(
              (i) => (i - 1 + galleryImages.length) % galleryImages.length
            )
          }
          onNext={() =>
            setLightboxIndex((i) => (i + 1) % galleryImages.length)
          }
        />
      )}
    </div>
  );
}

export default Gallery;