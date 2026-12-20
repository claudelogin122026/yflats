'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

export type FieldDef = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  options?: string[];
  required?: boolean;
  autoComplete?: string;
};

// One form component for viewings, valuations and contact messages.
// It posts to /api/enquiry; connect that route to email or a CRM before launch.
export default function EnquiryForm({
  kind,
  fields,
  submitLabel,
  extra,
}: {
  kind: 'viewing' | 'valuation' | 'contact';
  fields: FieldDef[];
  submitLabel: string;
  extra?: Record<string, string>;
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, ...extra, ...data }),
      });
      setState(res.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div className="stack" role="status">
        <h3 style={{ fontSize: 22 }}>Thanks, we've got it</h3>
        <p className="muted">Our team will get back to you within {site.responseTime}.</p>
      </div>
    );
  }

  return (
    <form className="stack" onSubmit={onSubmit}>
      {fields.map((f) => (
        <div className="field" key={f.name}>
          <label htmlFor={`${kind}-${f.name}`}>
            {f.label}
            {f.required ? '' : ' (optional)'}
          </label>
          {f.type === 'textarea' ? (
            <textarea id={`${kind}-${f.name}`} name={f.name} className="input" required={f.required} />
          ) : f.type === 'select' ? (
            <select id={`${kind}-${f.name}`} name={f.name} className="input" required={f.required}>
              {f.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input id={`${kind}-${f.name}`} name={f.name} type={f.type ?? 'text'} className="input" required={f.required} autoComplete={f.autoComplete} />
          )}
        </div>
      ))}
      <div aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }}>
        <label>
          Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="check" style={{ fontSize: 13 }}>
        <input type="checkbox" name="consent" required />
        <span>
          I agree to yFlats using these details to reply to me, as set out in the <a href="/privacy">privacy policy</a>.
        </span>
      </label>
      <button type="submit" className="btn btn-dark" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : submitLabel}
      </button>
      {state === 'error' && (
        <p role="alert" style={{ color: '#b00020', fontWeight: 700 }}>
          Sorry, that didn't send. Please try again or call us on {site.phone}.
        </p>
      )}
    </form>
  );
}
