'use client'
import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { SITE } from '@/lib/data'

type FormState = {
  name: string
  email: string
  company: string
  path: string
  budget: string
  message: string
}

type FieldError = Partial<Record<keyof FormState, string>>

const INITIAL: FormState = {
  name: '',
  email: '',
  company: '',
  path: '',
  budget: '',
  message: '',
}

function validate(form: FormState): FieldError {
  const errors: FieldError = {}
  if (!form.name.trim())    errors.name    = 'Name is required'
  if (!form.email.trim())   errors.email   = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email address'
  if (!form.path)           errors.path    = 'Please select a path'
  if (!form.message.trim()) errors.message = 'Tell us a little about your project'
  return errors
}

export default function Contact() {
  const { ref, inView } = useInView<HTMLElement>()
  const [form,     setForm]     = useState<FormState>(INITIAL)
  const [errors,   setErrors]   = useState<FieldError>({})
  const [touched,  setTouched]  = useState<Set<string>>(new Set())
  const [status,   setStatus]   = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const set = (k: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    if (touched.has(k)) {
      const errs = validate({ ...form, [k]: e.target.value })
      setErrors(errs)
    }
  }

  const blur = (k: keyof FormState) => () => {
    const next = new Set(touched).add(k)
    setTouched(next)
    const errs = validate(form)
    setErrors(errs)
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const allTouched = new Set<string>(Object.keys(form))
    setTouched(allTouched)
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setStatus('sending')
    // Simulate async submit — replace with real API call (e.g. Resend, Formspree)
    await new Promise(resolve => setTimeout(resolve, 1200))
    setStatus('sent')
  }

  const inputStyle = (field: keyof FormState) => ({
    '--border-color': errors[field] && touched.has(field)
      ? 'rgba(255,45,45,0.4)'
      : 'var(--border)',
  } as React.CSSProperties)

  return (
    <>
      <style>{`
        .contact { background: var(--bg); }
        .contact-layout {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: clamp(48px, 7vw, 112px);
        }
        .contact-h2 {
          font-family: var(--font-display);
          font-size: clamp(32px, 4.5vw, 64px);
          font-weight: 900;
          letter-spacing: -0.025em;
          line-height: 0.92;
          margin-bottom: 28px;
        }
        .contact-intro {
          font-family: var(--font-mono);
          font-size: clamp(11px, 1vw, 13px);
          color: var(--muted);
          line-height: 1.85;
          max-width: 400px;
          margin-bottom: 48px;
        }
        .contact-detail-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .contact-detail-label {
          font-family: var(--font-mono);
          font-size: 8px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--red);
          margin-bottom: 5px;
        }
        .contact-detail-value {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--ink-2);
        }
        .contact-detail-value a {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s;
          border-bottom: 1px solid transparent;
        }
        .contact-detail-value a:hover {
          color: var(--ink);
          border-bottom-color: var(--border-2);
        }
        /* Form */
        .form-grid {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
        }
        .form-field {
          display: flex;
          flex-direction: column;
          background: var(--border);
          gap: 1px;
          margin-bottom: 1px;
        }
        .form-field-inner {
          position: relative;
          background: var(--bg);
        }
        .form-input {
          width: 100%;
          padding: 18px 20px;
          background: var(--surface-2);
          border: 1px solid var(--border-color, var(--border));
          color: var(--ink);
          font-family: var(--font-mono);
          font-size: 12px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          display: block;
          -webkit-appearance: none;
        }
        .form-input::placeholder { color: var(--muted); }
        .form-input:focus {
          border-color: rgba(240,237,232,0.22);
          background: var(--surface-3);
        }
        .form-select {
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='7' viewBox='0 0 12 7'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23F0EDE8' stroke-opacity='.38' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: calc(100% - 18px) center;
          padding-right: 44px;
        }
        .form-select option { background: var(--surface-2); }
        .form-error {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.1em;
          color: var(--red);
          padding: 4px 20px 8px;
          background: var(--surface-2);
          border-left: 1px solid rgba(255,45,45,0.25);
          border-right: 1px solid rgba(255,45,45,0.25);
          border-bottom: 1px solid rgba(255,45,45,0.25);
        }
        .form-submit {
          width: 100%;
          padding: 20px 32px;
          background: var(--red);
          color: #fff;
          border: none;
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          transition: background 0.2s, transform 0.15s;
          margin-top: 1px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .form-submit:hover:not(:disabled) { background: var(--red-2); transform: translateY(-1px); }
        .form-submit:disabled { opacity: 0.6; cursor: not-allowed; }
        .form-privacy {
          font-family: var(--font-mono);
          font-size: 9px;
          color: var(--muted);
          line-height: 1.7;
          margin-top: 14px;
          letter-spacing: 0.03em;
        }
        /* Success */
        .contact-success {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: clamp(32px, 4vw, 56px);
          background: var(--surface);
          border: 1px solid var(--border);
          border-top: 2px solid var(--red);
        }
        .success-icon { font-size: 40px; color: var(--red); }
        .success-h3 {
          font-family: var(--font-display);
          font-size: clamp(20px, 2.5vw, 30px);
          font-weight: 900;
          letter-spacing: -0.02em;
        }
        .success-text {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--muted);
          line-height: 1.75;
        }
        /* Spinner */
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
          flex-shrink: 0;
        }
        @media (max-width: 768px) {
          .contact-layout { grid-template-columns: 1fr; }
          .form-row-2 { grid-template-columns: 1fr; }
        }
      `}</style>

      <section
        className="section contact"
        id="contact"
        ref={ref}
        aria-labelledby="contact-heading"
      >
        <div className={`section-label reveal${inView ? ' is-visible' : ''}`}>
          Get in Touch
        </div>

        <div className="contact-layout">
          {/* Left */}
          <div className={`reveal delay-1${inView ? ' is-visible' : ''}`}>
            <h2 id="contact-heading" className="contact-h2">
              Let's Make<br />Something<br />
              <span style={{ color: 'var(--red)' }}>Remarkable.</span>
            </h2>

            <p className="contact-intro">
              Book a free 30-minute discovery call. No pitch decks, no hard sells — just an
              honest conversation about where you are, where you want to be, and whether
              we're the right partner to get you there.
            </p>

            <div className="contact-detail-list" role="list">
              {[
                ['Email',         <a key="e" href={`mailto:${SITE.email}`}>{SITE.email}</a>],
                ['Response Time', 'Within 24 hours'],
                ['Discovery Call','Free · 30 min · No obligation'],
                ['Based In',      'Global — Remote-first'],
              ].map(([label, value]) => (
                <div key={label as string} role="listitem">
                  <div className="contact-detail-label">{label}</div>
                  <div className="contact-detail-value">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className={`reveal delay-2${inView ? ' is-visible' : ''}`}>
            {status === 'sent' ? (
              <div className="contact-success" role="status" aria-live="polite">
                <div className="success-icon" aria-hidden="true">◎</div>
                <h3 className="success-h3">Message Received.</h3>
                <p className="success-text">
                  Thank you — we'll be in touch within 24 hours to schedule your discovery
                  call. Your brand's story starts here.
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                aria-label="Contact form"
              >
                <div className="form-grid">
                  {/* Row 1: name + email */}
                  <div className="form-row-2">
                    <div>
                      <div className="form-field-inner">
                        <input
                          className="form-input"
                          style={inputStyle('name')}
                          type="text"
                          name="name"
                          id="f-name"
                          placeholder="Full Name *"
                          value={form.name}
                          onChange={set('name')}
                          onBlur={blur('name')}
                          autoComplete="name"
                          aria-required="true"
                          aria-invalid={!!errors.name && touched.has('name')}
                          aria-describedby={errors.name && touched.has('name') ? 'err-name' : undefined}
                        />
                      </div>
                      {errors.name && touched.has('name') && (
                        <div id="err-name" className="form-error" role="alert">{errors.name}</div>
                      )}
                    </div>

                    <div>
                      <div className="form-field-inner">
                        <input
                          className="form-input"
                          style={inputStyle('email')}
                          type="email"
                          name="email"
                          id="f-email"
                          placeholder="Email Address *"
                          value={form.email}
                          onChange={set('email')}
                          onBlur={blur('email')}
                          autoComplete="email"
                          aria-required="true"
                          aria-invalid={!!errors.email && touched.has('email')}
                          aria-describedby={errors.email && touched.has('email') ? 'err-email' : undefined}
                        />
                      </div>
                      {errors.email && touched.has('email') && (
                        <div id="err-email" className="form-error" role="alert">{errors.email}</div>
                      )}
                    </div>
                  </div>

                  {/* Row 2: company + path */}
                  <div className="form-row-2">
                    <div className="form-field-inner">
                      <input
                        className="form-input"
                        type="text"
                        name="company"
                        id="f-company"
                        placeholder="Company / Project Name"
                        value={form.company}
                        onChange={set('company')}
                        autoComplete="organization"
                      />
                    </div>

                    <div>
                      <div className="form-field-inner">
                        <select
                          className="form-input form-select"
                          style={inputStyle('path')}
                          name="path"
                          id="f-path"
                          value={form.path}
                          onChange={set('path')}
                          onBlur={blur('path')}
                          aria-required="true"
                          aria-invalid={!!errors.path && touched.has('path')}
                        >
                          <option value="" disabled>I want to... *</option>
                          <option value="build">Build my idea into a brand</option>
                          <option value="scale">Scale my existing business</option>
                          <option value="both">Both / Not sure yet</option>
                        </select>
                      </div>
                      {errors.path && touched.has('path') && (
                        <div id="err-path" className="form-error" role="alert">{errors.path}</div>
                      )}
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="form-field-inner">
                    <select
                      className="form-input form-select"
                      name="budget"
                      id="f-budget"
                      value={form.budget}
                      onChange={set('budget')}
                    >
                      <option value="" disabled>Approximate Budget (optional)</option>
                      <option value="under-5k">Under $5,000</option>
                      <option value="5-10k">$5,000 – $10,000</option>
                      <option value="10-25k">$10,000 – $25,000</option>
                      <option value="25-50k">$25,000 – $50,000</option>
                      <option value="50k-plus">$50,000+</option>
                      <option value="unsure">Not sure yet</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <div className="form-field-inner">
                      <textarea
                        className="form-input"
                        style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 140 } as React.CSSProperties}
                        name="message"
                        id="f-message"
                        rows={5}
                        placeholder="Tell us about your project or challenge... *"
                        value={form.message}
                        onChange={set('message')}
                        onBlur={blur('message')}
                        aria-required="true"
                        aria-invalid={!!errors.message && touched.has('message')}
                        aria-describedby={errors.message && touched.has('message') ? 'err-message' : undefined}
                      />
                    </div>
                    {errors.message && touched.has('message') && (
                      <div id="err-message" className="form-error" role="alert">{errors.message}</div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="form-submit"
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>Send Message →</>
                  )}
                </button>

                <p className="form-privacy">
                  By submitting this form you agree to our privacy policy. We'll never
                  share your information with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
