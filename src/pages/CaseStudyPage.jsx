import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiCheck } from 'react-icons/fi';
import { caseStudies } from '../data/caseStudies';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import CTASection from '../components/sections/CTASection';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return (
      <Container className="py-24 text-center space-y-5">
        <h1 className="text-3xl font-bold text-ink">Case study not found</h1>
        <p className="text-ink-muted">
          The campaign breakdown you’re looking for doesn’t exist or moved.
        </p>
        <Button to="/work" variant="primary">
          Back to Work
        </Button>
      </Container>
    );
  }

  return (
    <>
      <section className="pt-12 pb-16 border-b border-line-dark bg-canvas-dark text-white">
        <Container>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-400 hover:text-white mb-8"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to all work
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                  {study.category}
                </span>
                <span className="rounded-full border border-line-dark px-3 py-1 text-xs text-stone-300">
                  {study.industry}
                </span>
                <span className="rounded-full border border-line-dark px-3 py-1 text-xs text-stone-300">
                  {study.year}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-white leading-[1.08]">
                {study.headline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-stone-300 leading-[1.65]">
                {study.summary}
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-canvas-charcoal border border-line-dark p-4 sm:p-5"
                  >
                    <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {metric.value}
                    </p>
                    <p className="text-xs text-stone-400 mt-1">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-line-dark bg-stone-900">
                <img
                  src={study.image}
                  alt={study.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="text-xl font-bold text-ink mb-3">The Challenge</h2>
                <p className="text-[15px] sm:text-base text-ink-muted leading-[1.7]">
                  {study.challenge}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-ink mb-3">The Strategy</h2>
                <p className="text-[15px] sm:text-base text-ink-muted leading-[1.7]">
                  {study.strategy}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-ink mb-4">Key Execution</h2>
                <ul className="space-y-3">
                  {study.execution.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-ink-muted">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <FiCheck className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[15px] sm:text-base leading-[1.65]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-white border border-line-light p-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Client
                </p>
                <p className="text-lg font-bold text-ink">{study.client}</p>

                <div className="pt-4 border-t border-line-light">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-light mb-3">
                    Channels
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {study.channels.map((channel) => (
                      <Badge key={channel}>{channel}</Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-line-light">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-light mb-3">
                    Deliverables
                  </p>
                  <ul className="space-y-2 text-sm text-ink-muted">
                    {study.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <CTASection title="Want a similar roadmap for your brand?" />
    </>
  );
}
