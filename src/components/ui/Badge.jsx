export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-ink-muted ${className}`}
    >
      {children}
    </span>
  );
}
