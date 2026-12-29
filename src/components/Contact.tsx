import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Instagram,
  Linkedin,
  Mail,
  Palette,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { Magnetic } from './Magnetic';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot spam trap
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'integration-needed' | 'error';

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEndpoint = Boolean(SITE_CONFIG.formspreeEndpoint.trim());

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.website) {
      // Honeypot triggered: silently ignore automated spam
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('idle');
      return;
    }

    if (!hasEndpoint) {
      // Honest frontend-only behavior: never pretend a message was sent
      setSubmitState('integration-needed');
      return;
    }

    setSubmitState('submitting');
    try {
      const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      if (response.ok) {
        setSubmitState('success');
        setValues({ name: '', email: '', subject: '', message: '', website: '' });
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Details Column */}
          <ScrollReveal className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#64748B]">13 · Contact</p>
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
              >
                Let&apos;s Connect
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#475569]">
                I am always interested in learning, exchanging ideas, and connecting with
                people who share an interest in technology, education, and innovation.
              </p>
            </div>

            {/* Direct Email Block */}
            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-3">
              <p className="font-mono text-xs text-[#64748B]">Email Address</p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-base font-semibold text-[#111827] hover:text-[#2563EB] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-xs font-medium text-[#111827] hover:border-[#111827] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              {SITE_CONFIG.emailNeedsConfirmation && (
                <p className="text-[11px] text-[#64748B] leading-relaxed">
                  Supplied contact email — confirm before final public deployment.
                </p>
              )}
            </div>

            {/* Social Profiles */}
            <div className="space-y-3 pt-2">
              <p className="font-mono text-xs text-[#64748B]">Elsewhere Online</p>
              <ul className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                {[
                  {
                    label: 'LinkedIn',
                    handle: 'in/naeemur-cs',
                    url: SITE_CONFIG.socials.linkedin,
                    icon: Linkedin,
                  },
                  {
                    label: 'GitHub',
                    handle: 'isn71400-pixel',
                    url: SITE_CONFIG.socials.github,
                    icon: Github,
                  },
                  {
                    label: 'Behance',
                    handle: 'md_naeemur1145',
                    url: SITE_CONFIG.socials.behance,
                    icon: Palette,
                  },
                  {
                    label: 'Instagram',
                    handle: '@nrnloop.0x',
                    url: SITE_CONFIG.socials.instagram,
                    icon: Instagram,
                  },
                ].map((profile) => {
                  const Icon = profile.icon;
                  return (
                    <li key={profile.label}>
                      <a
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-3.5 flex items-center justify-between gap-4 text-sm hover:text-[#2563EB] transition-colors group"
                      >
                        <span className="inline-flex items-center gap-3 font-medium text-[#111827] group-hover:text-[#2563EB]">
                          <Icon className="h-4 w-4 text-[#64748B] group-hover:text-[#2563EB]" aria-hidden="true" />
                          {profile.label}
                        </span>
                        <span className="font-mono text-xs text-[#64748B]">
                          {profile.handle}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </ScrollReveal>

          {/* Accessible Integration-Ready Contact Form */}
          <ScrollReveal delay={110} className="lg:col-span-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
            <div className="mb-6 pb-4 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#111827]">Send a Message</h3>
              <span className="font-mono text-[11px] text-[#64748B]">
                {hasEndpoint ? 'Formspree connected' : 'Integration ready'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field for basic spam mitigation */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => setValues({ ...values, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#111827] mb-1.5"
                  >
                    Full Name <span className="text-[#64748B]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your name"
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm bg-white text-[#111827] placeholder:text-[#94A3B8] transition-colors ${
                      errors.name ? 'border-red-600' : 'border-[#CBD5E1] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#111827] mb-1.5"
                  >
                    Email Address <span className="text-[#64748B]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm bg-white text-[#111827] placeholder:text-[#94A3B8] transition-colors ${
                      errors.email ? 'border-red-600' : 'border-[#CBD5E1] focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#111827] mb-1.5"
                >
                  Subject <span className="text-[#64748B]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => setValues({ ...values, subject: e.target.value })}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Academic inquiry, collaboration, or hello"
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm bg-white text-[#111827] placeholder:text-[#94A3B8] transition-colors ${
                    errors.subject ? 'border-red-600' : 'border-[#CBD5E1] focus:border-[#2563EB]'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#111827] mb-1.5"
                >
                  Message <span className="text-[#64748B]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Write your message here..."
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm bg-white text-[#111827] placeholder:text-[#94A3B8] transition-colors resize-y ${
                    errors.message ? 'border-red-600' : 'border-[#CBD5E1] focus:border-[#2563EB]'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Submission Feedback States */}
              {submitState === 'integration-needed' && (
                <div
                  role="status"
                  className="rounded-lg border border-[#2563EB]/25 bg-[#2563EB]/5 p-4 flex items-start gap-3 text-sm text-[#1E293B]"
                >
                  <Info className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#111827]">
                      Form validation passed — endpoint not yet configured
                    </p>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      Your message was <strong>not sent</strong> because no backend or
                      Formspree endpoint is connected yet. Configure{' '}
                      <code className="font-mono text-[#111827]">
                        VITE_FORMSPREE_ENDPOINT
                      </code>{' '}
                      to enable live delivery, or email directly at{' '}
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-[#2563EB] underline underline-offset-2"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              {submitState === 'success' && (
                <div
                  role="status"
                  className="rounded-lg border border-[#0D9488]/30 bg-[#0D9488]/8 p-4 flex items-start gap-3 text-sm text-[#111827]"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Message sent</p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Thank you for reaching out. I will respond as soon as I can.
                    </p>
                  </div>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-900"
                >
                  <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Unable to send message</p>
                    <p className="text-xs text-red-800 mt-0.5">
                      Please try again or contact directly via{' '}
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="underline underline-offset-2"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#64748B]">
                  All fields marked with * are required.
                </p>
                <Magnetic>
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    data-cursor="button"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111827] text-white text-sm font-semibold hover:bg-[#2563EB] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 transition-all duration-200 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </Magnetic>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
