const tickerItems = [
  'Paid Social Ads',
  'Short-Form Reels',
  'Technical SEO',
  'Conversion Landing Pages',
  'Brand Identity',
  'Email Retention Flows',
  'Creative Testing',
  'Google Search',
];

export default function ChannelMarquee() {
  const repeated = [...tickerItems, ...tickerItems];

  return (
    <section
      aria-label="Core capabilities"
      className="bg-canvas-dark text-white py-4 border-y border-stone-800 overflow-hidden"
    >
      <div className="flex w-max animate-marquee items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-stone-200">
              {item}
            </span>
            <span className="text-brand-bright text-sm" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
