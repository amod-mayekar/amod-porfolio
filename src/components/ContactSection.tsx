import { type FormEvent, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail, MapPin } from 'lucide-react';

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjyrryyb';

interface ToastState {
  type: 'success' | 'error';
  message: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const envEndpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim();
  const formEndpoint = envEndpoint && envEndpoint.length > 0 ? envEndpoint : DEFAULT_FORMSPREE_ENDPOINT;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setToast({
        type: 'error',
        message: 'Please fill in your name, email, and project message.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setToast({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setSubmitting(true);
    setToast(null);

    try {
      const res = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setToast({
        type: 'success',
        message: `Thanks ${trimmedName}! Your message has been received — I will get back to you soon.`,
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setToast({
        type: 'error',
        message: 'Unable to send right now. Please try again or email amodmayekar@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 border-t border-light-border dark:border-dark-border reveal-item"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="font-headline text-[28px] leading-9 md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.4px] md:tracking-[-0.6px] text-light-on-surface dark:text-dark-on-surface text-balance">
              Let&#39;s Build Something Together
            </h2>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-secondary dark:text-dark-on-surface-secondary text-pretty">
              Have a mobile app idea, enterprise digitization project, or engineering collaboration in mind? Drop a message and I&#39;ll get back to you soon.
            </p>
          </div>

          <div className="flex items-center gap-2 text-light-on-surface-secondary dark:text-dark-on-surface-secondary">
            <MapPin className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
            <span className="font-body text-[15px]">Kolhapur, Maharashtra</span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <a
              href="mailto:amodmayekar@gmail.com"
              aria-label="Email Amod Mayekar"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-muted dark:hover:bg-dark-surface-muted transition-colors duration-200"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/amod-mayekar-045728123/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Amod Mayekar on LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-muted dark:hover:bg-dark-surface-muted transition-colors duration-200"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://github.com/amod-mayekar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Amod Mayekar on GitHub"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-muted dark:hover:bg-dark-surface-muted transition-colors duration-200"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column: Contact Card */}
        <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-border dark:border-dark-border shadow-sm">
          <form action={formEndpoint} method="POST" onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Name
              </span>
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-xl bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary focus:border-light-primary dark:focus:border-dark-primary font-body text-[15px] transition-colors duration-200"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Email
              </span>
              <input
                type="email"
                name="email"
                required
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-2.5 rounded-xl bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary focus:border-light-primary dark:focus:border-dark-primary font-body text-[15px] transition-colors duration-200"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Message
              </span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or idea..."
                className="w-full px-4 py-2.5 rounded-xl bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary focus:border-light-primary dark:focus:border-dark-primary font-body text-[15px] transition-colors duration-200 resize-y"
              />
            </label>

            {toast && (
              <div
                role="status"
                aria-live="polite"
                className={`p-4 rounded-xl font-body text-sm flex items-center gap-2.5 ${
                  toast.type === 'success'
                    ? 'bg-success text-on-success'
                    : 'bg-error text-on-error'
                }`}
              >
                {toast.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                )}
                <span>{toast.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-gradient-start to-gradient-end text-light-on-primary font-label text-[15px] font-semibold shadow-sm hover:opacity-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-opacity duration-200 cursor-pointer"
            >
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
