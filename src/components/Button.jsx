import { Link } from 'react-router-dom';

function Button({
  to,
  href,
  variant = 'primary',
  children,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 group';
  const variants = {
    primary: 'bg-burgundy text-cream hover:bg-charcoal',
    secondary:
      'border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream',
    outline:
      'border border-cream text-cream hover:bg-cream hover:text-charcoal',
  };
  const classes = `${base} ${variants[variant]} ${className}`;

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
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  if (href)
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {content}
      </a>
    );
  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

export default Button;