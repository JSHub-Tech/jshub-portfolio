import { FiMail, FiMapPin, FiArrowUpRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { siteConfig } from '../../data/siteConfig';

const nextSteps = [
  { step: '01', text: '48-hour review of your website & ads' },
  { step: '02', text: '20-minute intro & planning call' },
  { step: '03', text: 'Simple 3-month action plan & pricing' },
];

export default function ContactInfoCards() {
  return (
    <div className="space-y-4">
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-2xl bg-white border border-line-light p-6 hover:border-ink/40 transition-colors"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <FaWhatsapp className="w-5 h-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Chat on WhatsApp</p>
              <p className="text-sm text-ink-muted mt-1">
                Prefer a quick intro? Message our team directly.
              </p>
              <p className="text-xs font-medium text-ink mt-3">{siteConfig.phone}</p>
            </div>
          </div>
          <FiArrowUpRight className="w-4 h-4 text-ink-light group-hover:text-ink shrink-0" />
        </div>
      </a>

      <a
        href={`mailto:${siteConfig.email}`}
        className="group block rounded-2xl bg-white border border-line-light p-6 hover:border-ink/40 transition-colors"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <FiMail className="w-5 h-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Email Us Directly</p>
              <p className="text-sm text-ink-muted mt-1">
                Send project details, ideas, or partnership questions.
              </p>
              <p className="text-xs font-medium text-ink mt-3">{siteConfig.email}</p>
            </div>
          </div>
          <FiArrowUpRight className="w-4 h-4 text-ink-light group-hover:text-ink shrink-0" />
        </div>
      </a>

      <div className="rounded-2xl bg-white border border-line-light p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-canvas text-ink">
            <FiMapPin className="w-5 h-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Studio Location</p>
            <p className="text-sm text-ink-muted mt-1">
              {siteConfig.location} — working with brands globally across GMT, GST, and EST time zones.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-canvas-dark text-white p-6 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red-400">
          What Happens Next
        </p>
        <ul className="space-y-3">
          {nextSteps.map((item) => (
            <li key={item.step} className="flex items-center gap-3 text-sm text-stone-200">
              <span className="font-display text-xs font-bold text-stone-400">
                {item.step}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
