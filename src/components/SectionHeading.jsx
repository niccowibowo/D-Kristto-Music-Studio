function SectionHeading({ label, title, subtitle, align = 'left' }) {
  const center = align === 'center';
  return (
    <div
      className={`mb-12 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
      data-reveal
    >
      {label && (
        <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-orange">
          {label}
        </p>
      )}
      <h2 className="mb-6 font-serif-display text-4xl leading-[0.95] md:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed opacity-70 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;