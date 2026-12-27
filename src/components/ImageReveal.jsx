/**
 * Wraps an <img> with a clip-path reveal trigger.
 * Usage: <ImageReveal src="..." alt="..." className="aspect-[4/5]" />
 */
function ImageReveal({ src, alt, className = '', imgClassName = '', loading = 'lazy' }) {
  return (
    <div className={`overflow-hidden ${className}`} data-reveal-image>
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export default ImageReveal;