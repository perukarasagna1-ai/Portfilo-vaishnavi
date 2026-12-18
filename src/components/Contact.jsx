import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react';
import { Reveal } from './Reveal';

const MAX_MESSAGE_LEN = 800;

export function Contact({ personal, contactConfig, onNotify }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    inquiryType: contactConfig.inquiryTypes[0],
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a brief subject.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please share at least 15 characters about your message.';
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      onNotify?.('Email address copied to clipboard');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.(`Email: ${personal.email}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.honeypot) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      if (contactConfig.formEndpoint) {
        const res = await fetch(contactConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            inquiryType: form.inquiryType,
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else {
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      setSubmittedData({
        name: form.name.trim(),
        email: form.email.trim(),
        inquiryType: form.inquiryType,
        subject: form.subject.trim(),
        message: form.message.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });

      setForm({
        name: '',
        email: '',
        inquiryType: contactConfig.inquiryTypes[0],
        subject: '',
        message: '',
        honeypot: '',
      });
      onNotify?.('Message prepared and confirmed!');
    } catch {
      onNotify?.('Unable to send right now — please use the direct email option.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(`[${data.inquiryType}] ${data.subject}`);
    const body = encodeURIComponent(
      `Hi ${personal.name},\n\n${data.message}\n\nBest,\n${data.name} (${data.email})`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <MessageSquare size={15} /> 05 // Get In Touch
            </span>
            <h2 className="section-title">
              Let&apos;s build something{' '}
              <span className="gradient-text">impactful together.</span>
            </h2>
            <p className="section-subtitle">
              Whether it&apos;s a full-time engineering role, a freelance build, or an exciting tech collaboration, drop a message below.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={70}>
            <div className="glass-card">
              <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>
                Direct Channels
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Prefer reaching out directly? Copy my email or connect via social channels.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-left">
                    <div className="contact-icon">
                      <Mail size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Email</div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{personal.email}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    {copied ? <Check size={16} style={{ color: 'var(--accent-secondary)' }} /> : <Copy size={16} />}
                  </button>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-left">
                    <div className="contact-icon">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Location</div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{personal.location}</div>
                    </div>
                  </div>
                  <span className="achievement-badge">Remote OK</span>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-left">
                    <div className="contact-icon">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Response Time</div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Within 24 hours</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="glass-card">
              {submittedData ? (
                <div className="form-success-card" role="status" aria-live="polite">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-secondary)' }}>
                    <CheckCircle2 size={24} />
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                      Thank you, {submittedData.name}!
                    </h3>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    Your inquiry (<strong>{submittedData.subject}</strong>) has been recorded at{' '}
                    {submittedData.timestamp}. You can also launch your email client with this prefilled message or send another inquiry.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                    <a href={buildMailtoHref(submittedData)} className="btn btn-primary btn-sm">
                      <Mail size={15} />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSubmittedData(null)}
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <input
                    type="text"
                    name="website"
                    value={form.honeypot}
                    onChange={(e) => handleChange('honeypot', e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ display: 'none' }}
                  />

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className={`form-input ${errors.name ? 'invalid' : ''}`}
                        placeholder="e.g., Ananya Sharma"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className={`form-input ${errors.email ? 'invalid' : ''}`}
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-type" className="form-label">
                        Inquiry Type
                      </label>
                      <select
                        id="contact-type"
                        className="form-select"
                        value={form.inquiryType}
                        onChange={(e) => handleChange('inquiryType', e.target.value)}
                      >
                        {contactConfig.inquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-subject" className="form-label">
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        className={`form-input ${errors.subject ? 'invalid' : ''}`}
                        placeholder="Project / Role discussion"
                        value={form.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                      />
                      {errors.subject && <span className="form-error">{errors.subject}</span>}
                    </div>

                    <div className="form-field full">
                      <label htmlFor="contact-message" className="form-label">
                        <span>Message *</span>
                        <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                          {form.message.length}/{MAX_MESSAGE_LEN}
                        </span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        maxLength={MAX_MESSAGE_LEN}
                        className={`form-textarea ${errors.message ? 'invalid' : ''}`}
                        placeholder="Tell me about your team, timeline, or idea..."
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                      />
                      {errors.message && <span className="form-error">{errors.message}</span>}
                    </div>
                  </div>

                  <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      * Required fields — validated before sending
                    </span>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      <Send size={16} />
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
