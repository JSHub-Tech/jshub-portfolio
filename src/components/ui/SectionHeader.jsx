export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  const titleColor = theme === 'dark' ? 'text-white' : 'text-ink';
  const descColor = theme === 'dark' ? 'text-stone-400' : 'text-ink-muted';
  const eyebrowColor = theme === 'dark' ? 'text-stone-400' : 'text-ink-light';

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <p className={`text-xs font-medium uppercase tracking-[0.16em] mb-3.5 ${eyebrowColor}`}>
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
