import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  if (currentIndex === null || currentIndex === undefined) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95">
      <button
        onClick={onClose}
        className="absolute right-6 top-6 z-10 text-cream transition-colors hover:text-gold"
        aria-label="Close"
      >
        <X size={28} strokeWidth={1.5} />
      </button>
      <button
        onClick={onPrev}
        className="absolute left-4 z-10 text-cream transition-colors hover:text-gold md:left-10"
        aria-label="Previous"
      >
        <ChevronLeft size={36} strokeWidth={1.5} />
      </button>
      <button
        onClick={onNext}
        className="absolute right-4 z-10 text-cream transition-colors hover:text-gold md:right-10"
        aria-label="Next"
      >
        <ChevronRight size={36} strokeWidth={1.5} />
      </button>

      <div className="max-h-[85vh] max-w-[90vw]">
        <img
          src={images[currentIndex]}
          alt={`Gallery ${currentIndex + 1}`}
          className="max-h-[85vh] max-w-full object-contain"
        />
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-widest text-cream/70">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}

export default Lightbox;