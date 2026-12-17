import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-ink text-white hover:bg-brand shadow-sm',
  brand:
    'bg-brand text-white hover:bg-brand-hover shadow-sm',
  secondary:
    'bg-white text-ink border border-line-light hover:border-ink/40',
  light:
    'bg-white text-ink hover:bg-canvas-sand shadow-sm',
  lightOutline:
    'bg-transparent text-white border border-white/40 hover:border-white',
  darkOutline:
    'bg-transparent text-white border border-line-dark hover:border-white/50',
  ghost:
    'text-ink hover:text-brand',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40';
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
