import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Instagram,
  ArrowUp,
  Terminal,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { profile } from '../config/profile';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: 'Collaboration / Project Inquiry',
  message: '',
  botcheck: '', // Hidden spam honeypot
};

export default function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [copiedDraft, setCopiedDraft] = useState(false);

  const githubUrl = `https://github.com/${profile.githubUsername}`;
  const emailUrl = `mailto:${profile.links.email}`;
  const linkedinUrl = profile.links.linkedin;
  const instagramUrl = profile.links.instagram;

  const web3Key = (profile.contactForm?.web3formsAccessKey || '').trim();
  const formspreeUrl = (profile.contactForm?.formspreeEndpoint || '').trim();
  const hasApiBackend = Boolean(web3Key || formspreeUrl);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = emailUrl;
    }
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (status.type === 'error') {
      setStatus({ type: '', text: '' });
    }
  };

  const validateForm = () => {
    if (form.botcheck) {
      return 'Spam check triggered.';
    }
    if (form.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      return 'Please write a short message (at least 10 characters).';
    }
    return '';
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim() || 'Message'} — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nReply-To: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${profile.links.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyFormattedMessage = async () => {
    const err = validateForm();
    if (err) {
      setStatus({ type: 'error', text: err });
      return;
    }
    const formatted = `To: ${profile.links.email}\nSubject: [Portfolio] ${form.subject}\nFrom: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setStatus({
        type: 'success',
        text: 'Message copied! Paste it into your email app to send directly.',
      });
      setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not copy automatically — please use the Open Email Draft button.',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: 'error', text: validationError });
      return;
    }

    // If neither Web3Forms nor Formspree is configured yet, launch a real pre-filled email draft
    if (!hasApiBackend) {
      window.location.href = buildMailtoHref();
      setStatus({
        type: 'info',
        text: `Opened your email app with a pre-filled draft to ${profile.links.email}. No desktop mail app? Use "Copy Message" below.`,
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      if (web3Key) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: `[Portfolio] ${form.subject.trim()}`,
            message: form.message.trim(),
            botcheck: false,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Unable to deliver message right now.');
        }
      } else if (formspreeUrl) {
        const res = await fetch(formspreeUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error('Formspree returned an error while sending your message.');
        }
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        text: 'Message sent! Thank you for reaching out — I will reply as soon as possible.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Something went wrong. Please email me directly instead.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const contactCards = [
    {
      label: 'Email',
      value: profile.links.email,
      href: emailUrl,
      icon: Mail,
      isEmail: true,
    },
    {
      label: 'GitHub',
      value: `github.com/${profile.githubUsername}`,
      href: githubUrl,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      value: 'Manmohan Singh · Graphic Era',
      href: linkedinUrl,
      icon: Linkedin,
    },
    {
      label: 'Instagram',
      value: profile.links.instagramHandle || `@${profile.githubUsername}`,
      href: instagramUrl,
      icon: Instagram,
    },
  ];

  return (
    <>
      <section id="contact" className="relative py-24 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <SectionHeader
            eyebrow="CONTACT"
            title="Let's Connect"
            subtitle="Always open to connecting with recruiters, fellow developers, and CS students — send a quick message directly below or reach out on any platform."
            align="center"
          />

          <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-6 max-w-5xl mx-auto items-stretch">
            {/* Left Column: 2x2 Direct Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactCards.map((card, index) => {
                const Icon = card.icon;
                const isMail = card.href.startsWith('mailto:');

                return (
                  <div
                    key={card.label}
                    style={{ transitionDelay: `${index * 65}ms` }}
                    className="reveal card-surface rounded-2xl p-5 sm:p-6 text-center flex flex-col items-center justify-between group hover:-translate-y-1"
                  >
                    <a
                      href={card.href}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noreferrer'}
                      className="flex flex-col items-center w-full cursor-pointer"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#1f0e13] border border-[#52111c] flex items-center justify-center text-[#e6c687] group-hover:scale-110 group-hover:border-[#e6c687]/70 group-hover:shadow-[0_0_20px_rgba(230,198,135,0.25)] transition-all duration-300 mb-3.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-medium text-[#f5efe6]">
                        {card.label}
                      </h3>
                      <p className="mt-1 font-body text-[13px] text-[#c2b3ab] break-words">
                        {card.value}
                      </p>
                    </a>

                    {card.isEmail && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#190b10] border border-[#3d1822] hover:border-[#e6c687]/70 font-body text-xs font-medium text-[#e6c687] transition-colors cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Inline Quick-Message Form */}
            <div className="reveal card-surface rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#281017]">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-medium text-[#f5efe6]">
                      Send a Quick Message
                    </h3>
                    <p className="mt-0.5 font-body text-xs sm:text-[13px] text-[#86716f]">
                      {hasApiBackend
                        ? 'Zero-spam direct delivery to my inbox.'
                        : 'Direct email draft — or configure Web3Forms in profile.js for 1-click delivery.'}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#180b0f] border border-[#3d1822] font-mono text-[10px] text-[#e6c687]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#b54d60]" />
                    <span>Spam-Free</span>
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Hidden Honeypot against automated bots */}
                  <input
                    type="text"
                    name="botcheck"
                    value={form.botcheck}
                    onChange={handleChange('botcheck')}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-body text-xs font-medium text-[#c2b3ab] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder="Aarav Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d0507] border border-[#3d1822] focus:border-[#e6c687]/70 focus:outline-none font-body text-sm text-[#f5efe6] placeholder:text-[#86716f]/70 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-body text-xs font-medium text-[#c2b3ab] mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d0507] border border-[#3d1822] focus:border-[#e6c687]/70 focus:outline-none font-body text-sm text-[#f5efe6] placeholder:text-[#86716f]/70 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-body text-xs font-medium text-[#c2b3ab] mb-1.5"
                    >
                      Topic
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange('subject')}
                      placeholder="Internship / Collaboration / Feedback"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d0507] border border-[#3d1822] focus:border-[#e6c687]/70 focus:outline-none font-body text-sm text-[#f5efe6] placeholder:text-[#86716f]/70 transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block font-body text-xs font-medium text-[#c2b3ab]"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[11px] text-[#86716f]">
                        {form.message.length}/1000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      maxLength={1000}
                      required
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Write your message here..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d0507] border border-[#3d1822] focus:border-[#e6c687]/70 focus:outline-none font-body text-sm text-[#f5efe6] placeholder:text-[#86716f]/70 resize-y transition-colors"
                    />
                  </div>

                  {status.text && (
                    <div
                      role="status"
                      className={`rounded-xl px-3.5 py-2.5 border flex items-start gap-2.5 font-body text-xs sm:text-[13px] ${
                        status.type === 'error'
                          ? 'bg-[#2a0b12] border-[#b82940] text-[#ffd6dc]'
                          : status.type === 'success'
                            ? 'bg-[#1a150c] border-[#735e36] text-[#e6c687]'
                            : 'bg-[#160a0e] border-[#5c202c] text-[#f5efe6]'
                      }`}
                    >
                      {status.type === 'error' ? (
                        <AlertCircle className="w-4 h-4 text-[#ff7b8e] shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-[#e6c687] shrink-0 mt-0.5" />
                      )}
                      <span>{status.text}</span>
                    </div>
                  )}

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-body text-sm font-medium btn-oxblood disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{hasApiBackend ? 'Send Message' : 'Open Email Draft'}</span>
                        </>
                      )}
                    </button>

                    {!hasApiBackend && (
                      <button
                        type="button"
                        onClick={handleCopyFormattedMessage}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-body text-xs sm:text-sm font-medium btn-secondary cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#e6c687]" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#e6c687]" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-[#281017] bg-[#070304] py-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between gap-8 pb-8 border-b border-[#281017]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#180b0f] border border-[#3d1822] flex items-center justify-center text-[#e6c687]">
                  <Terminal className="w-4 h-4" />
                </span>
                <span className="font-display font-medium text-base text-[#f5efe6]">
                  {profile.name}
                </span>
              </div>
              <p className="mt-2.5 font-body text-sm text-[#86716f] max-w-md leading-relaxed">
                {profile.role} — {profile.tagline}
              </p>

              {/* Quick Social Icons */}
              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-[#150a0d] border border-[#281017] text-[#c2b3ab] hover:text-[#e6c687] hover:border-[#5c202c] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-[#150a0d] border border-[#281017] text-[#c2b3ab] hover:text-[#e6c687] hover:border-[#5c202c] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-lg bg-[#150a0d] border border-[#281017] text-[#c2b3ab] hover:text-[#e6c687] hover:border-[#5c202c] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={emailUrl}
                  aria-label="Email"
                  className="p-2 rounded-lg bg-[#150a0d] border border-[#281017] text-[#c2b3ab] hover:text-[#e6c687] hover:border-[#5c202c] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-2.5 font-body text-[13px] font-medium self-start">
              {profile.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[#c2b3ab] hover:text-[#e6c687] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-[#86716f]">
            <p>
              © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
            </p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[#c2b3ab] hover:text-[#e6c687] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
