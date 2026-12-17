const tickerItems = [
  'Paid Social Ads',
  'Short-Form Reels',
  'Google Search & SEO',
  'High-Converting Pages',
  'Brand Identity',
  'Automated Email Flows',
  'Ad Creative Testing',
  'Google Ads',
];

export default function ChannelMarquee() {
  const repeated = [...tickerItems, ...tickerItems];

  return (
    <section
      aria-label="Core capabilities"
      className="bg-canvas-dark text-white py-4 border-y border-line-dark overflow-hidden"
    >
      <div className="flex w-max animate-marquee items-center gap-8">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-stone-200">
              {item}
            </span>
            <span className="text-red-400 text-sm" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
