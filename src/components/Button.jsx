import { Link } from 'react-router-dom';

/**
 * Editorial button — inline link style with an arrow.
 * Variants: primary (burgundy pill) | ghost (underlined) | light (cream pill on dark).
 */
function Button({ to, href, variant = 'primary', children, className = '' }) {
  const base =
    'group inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300';

  const variants = {
    primary:
      'rounded-full bg-burgundy px-6 py-3 text-cream hover:bg-charcoal md:px-8 md:py-4',
    ghost:
      'border-b border-charcoal pb-1 text-charcoal hover:border-burgundy hover:text-burgundy',
    light:
      'rounded-full bg-cream px-6 py-3 text-burgundy hover:bg-orange hover:text-cream md:px-8 md:py-4',
    outline:
      'rounded-full border border-cream px-6 py-3 text-cream hover:bg-cream hover:text-charcoal md:px-8 md:py-4',
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  );

  if (to)
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  return <button className={cls}>{content}</button>;
}

export default Button;