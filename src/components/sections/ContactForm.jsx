import { useState } from 'react';
import { FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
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
  botcheck: '',
};

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim();

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'mailto' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck) return;

    if (!WEB3FORMS_KEY) {
      window.location.href = buildMailtoUrl();
      setStatus('mailto');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New JSHub Inquiry: ${formData.service} (${formData.company || formData.name})`,
          from_name: formData.name,
          name: formData.name,
          email: formData.email,
          company: formData.company || 'Not provided',
          service: formData.service,
          budget: formData.budget,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('sent');
      } else {
        setErrorMessage(result.message || 'Could not send message. Please try again or email us directly.');
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error while sending. You can use the direct email option below.');
      setStatus('error');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-stone-200 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-light focus:border-ink focus:bg-white focus:outline-none transition-colors';
  const labelClass = 'block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2';

  if (status === 'sent' || status === 'mailto') {
    const isDirectApi = status === 'sent';
    return (
      <div className="rounded-3xl bg-white border border-stone-200 p-8 sm:p-10 text-center space-y-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand mx-auto">
          <FiCheckCircle className="w-6 h-6" />
        </span>
        <h3 className="text-2xl font-bold text-ink">
          {isDirectApi ? 'Inquiry received' : 'Your email draft is ready'}
        </h3>
        <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
          {isDirectApi ? (
            <>
              Thanks, <span className="font-medium text-ink">{formData.name}</span>.
              We’ve received your brief and will reply to{' '}
              <span className="font-medium text-ink">{formData.email}</span> within one
              business day.
            </>
          ) : (
            <>
              Your mail app should open with your brief pre-filled for{' '}
              <span className="font-medium text-ink">{siteConfig.email}</span>. If it
              didn’t open, launch it below or reach us on WhatsApp.
            </>
          )}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          {!isDirectApi && (
            <Button href={buildMailtoUrl()} variant="primary">
              Open Mail App
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setStatus('idle');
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
      className="rounded-2xl sm:rounded-3xl bg-white border border-stone-200 p-5 sm:p-8 lg:p-10 space-y-5"
    >
      {/* Honeypot field against spam bots */}
      <input
        type="checkbox"
        name="botcheck"
        checked={Boolean(formData.botcheck)}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))
        }
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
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
            autoComplete="email"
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
          autoComplete="organization"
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

      {status === 'error' && (
        <div className="rounded-xl bg-brand-soft border border-brand/20 px-4 py-3 flex items-start gap-2.5 text-xs text-brand">
          <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={status === 'submitting'}
        className="w-full py-3.5 disabled:opacity-60"
      >
        <FiSend className="w-4 h-4" />
        {status === 'submitting' ? 'Sending Inquiry...' : 'Send Project Inquiry'}
      </Button>
    </form>
  );
}
