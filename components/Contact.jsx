'use client';
import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import profile from '../data/profile';
import SectionHeader from './SectionHeader';
import { ArrowUpRightIcon } from './icons';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status === 'sent' || status === 'error') {
      const t = setTimeout(() => setStatus(null), 6000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .send(
        process.env.NEXT_PUBLIC_MY_SERVICE_ID,
        process.env.NEXT_PUBLIC_MY_TEMPLATE_ID,
        {
          name: form.name,
          from_email: form.email,
          reply_to: form.email,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: process.env.NEXT_PUBLIC_MY_PUBLIC_KEY },
      )
      .then(() => {
        setStatus('sent');
        setForm(EMPTY_FORM);
      })
      .catch(() => setStatus('error'));
  };

  return (
    <section className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader id="contact-heading" index="05" label="contact" title="Let's build something" />

        <div className="contact-grid">
          <div className="contact-cta reveal">
            <p className="contact-lead">{profile.openTo} The fastest way to reach me is email.</p>

            <a href={`mailto:${profile.email}`} className="contact-email">
              {profile.email}
              <ArrowUpRightIcon size={22} />
            </a>

            <div className="contact-row">
              <button type="button" className="btn btn-ghost btn-sm" onClick={copyEmail}>
                {copied ? '✓ copied' : 'copy email'}
              </button>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-link text-link--muted">
                linkedin <ArrowUpRightIcon />
              </a>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="text-link text-link--muted">
                github <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <form className="term contact-term reveal" onSubmit={sendEmail} aria-label="Contact form">
            <div className="term-bar">
              <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="term-title">new-message.txt</span>
            </div>

            <div className="term-form">
              <div className="tf-row">
                <label htmlFor="contact-name">name:</label>
                <input id="contact-name" required placeholder="your name" value={form.name} onChange={update('name')} />
              </div>
              <div className="tf-row">
                <label htmlFor="contact-email">email:</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={update('email')}
                />
              </div>
              <div className="tf-row">
                <label htmlFor="contact-subject">subject:</label>
                <input
                  id="contact-subject"
                  required
                  placeholder="a role, a project, or just hi"
                  value={form.subject}
                  onChange={update('subject')}
                />
              </div>
              <div className="tf-row tf-row--block">
                <label htmlFor="contact-message">message:</label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="tell me a bit about it…"
                  value={form.message}
                  onChange={update('message')}
                />
              </div>

              <div className="tf-footer">
                <p className="tf-status" role="status" aria-live="polite">
                  {status === 'sending' && <span>sending…</span>}
                  {status === 'sent' && <span className="tf-ok">✓ sent. I&apos;ll reply soon.</span>}
                  {status === 'error' && <span className="tf-err">✗ couldn&apos;t send. Please email me instead.</span>}
                </p>
                <button type="submit" className="btn btn-primary btn-sm" disabled={status === 'sending'}>
                  send message ↵
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
