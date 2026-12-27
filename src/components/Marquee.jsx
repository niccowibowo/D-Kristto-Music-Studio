/**
 * Infinite scrolling marquee strip.
 */
function Marquee({ items = [], className = '' }) {
  const content = (
    <div className="flex shrink-0 items-center">
      {items.map((text, i) => (
        <span
          key={i}
          className="mx-8 whitespace-nowrap text-[clamp(2rem,6vw,5rem)] leading-none"
        >
          {text}
          <span className="mx-8 text-orange">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="flex w-max animate-marquee">
        {content}
        {content}
      </div>
    </div>
  );
}

export default Marquee;