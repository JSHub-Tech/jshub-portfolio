import { useState } from 'react';
import { FiSend, FiCheckCircle } from 'react-icons/fi';
import { siteConfig } from '../../data/siteConfig';
import { services } from '../../data/services';
import Button from '../ui/Button';

const budgetOptions = [
  'Under $1,500 / mo',
  '$1,500 – $3,500 / mo',
  '$3,500 – $7,500 / mo',
  '$7,500+ / mo',
  'One-time project',
];

const initialForm = {
  name: '',
  email: '',
  company: '',
  service: services[0].title,
  budget: budgetOptions[1],
  message: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `[JSHub Inquiry] ${formData.service} — ${formData.company || formData.name}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Company / Website: ${formData.company || 'N/A'}`,
        `Service Interested In: ${formData.service}`,
        `Estimated Budget: ${formData.budget}`,
        '',
        'Project Details:',
        formData.message,
      ].join('\n')
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = buildMailtoUrl();
    setSubmitted(true);
  };

  const inputClass =
    'w-full rounded-xl border border-stone-200 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-light focus:border-ink focus:bg-white focus:outline-none transition-colors';
  const labelClass = 'block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2';

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white border border-stone-200 p-8 sm:p-10 text-center space-y-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand mx-auto">
          <FiCheckCircle className="w-6 h-6" />
        </span>
        <h3 className="text-2xl font-bold text-ink">Your email draft is ready</h3>
        <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
          Your default mail app should open with your brief pre-filled for{' '}
          <span className="font-medium text-ink">{siteConfig.email}</span>. If it
          didn’t open, you can launch it directly below or reach us on WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Button href={buildMailtoUrl()} variant="primary">
            Open Mail App
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setSubmitted(false);
              setFormData(initialForm);
            }}
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-stone-200 p-7 sm:p-10 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Alex Morgan"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="alex@company.com"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Company or Website
        </label>
        <input
          id="company"
          name="company"
          type="text"
          placeholder="https://yourbrand.com"
          value={formData.company}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="service" className={labelClass}>
            Primary Service
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className={inputClass}
          >
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Monthly Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className={inputClass}
          >
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Tell us about your goals *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Share what you're launching or looking to scale, your current channels, and target timeline..."
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      <Button type="submit" variant="primary" className="w-full py-3.5">
        <FiSend className="w-4 h-4" />
        Send Project Inquiry
      </Button>
    </form>
  );
}
