export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  layout = 'stack',
  theme = 'light',
  className = '',
}) {
  const titleColor = theme === 'dark' ? 'text-white' : 'text-ink';
  const descColor = theme === 'dark' ? 'text-stone-400' : 'text-ink-muted';
  const eyebrowColor = theme === 'dark' ? 'text-stone-400' : 'text-ink-light';

  if (layout === 'split') {
    return (
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end ${className}`}
      >
        <div className="lg:col-span-7">
          {eyebrow && (
            <p className={`text-xs font-medium uppercase tracking-[0.16em] mb-3 ${eyebrowColor}`}>
              {eyebrow}
            </p>
          )}
          <h2
            className={`text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.06] tracking-[-0.03em] ${titleColor}`}
          >
            {title}
          </h2>
        </div>

        {(description || action) && (
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
            {description && (
              <p className={`text-[15px] sm:text-base leading-[1.6] lg:text-right ${descColor}`}>
                {description}
              </p>
            )}
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className={`text-xs font-medium uppercase tracking-[0.16em] mb-3 ${eyebrowColor}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-[-0.03em] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[15px] sm:text-base leading-[1.65] ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
