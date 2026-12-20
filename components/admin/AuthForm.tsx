'use client';

import { useState } from 'react';
import { call } from './api';

export default function AuthForm({ mode }: { mode: 'login' | 'setup' }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (mode === 'setup' && data.password !== data.confirm) {
      setBusy(false);
      return setError('The two passwords don’t match');
    }
    const res = await call(`/api/admin/${mode}`, 'POST', data);
    if (res.ok) window.location.href = '/admin';
    else {
      setError(res.error ?? 'Something went wrong');
      setBusy(false);
    }
  }

  return (
    <form className="stack" onSubmit={onSubmit} style={{ gap: 16 }}>
      {mode === 'setup' && (
        <>
          <div className="field">
            <label htmlFor="code">Setup code</label>
            <input id="code" name="code" className="input" required autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" className="input" required autoComplete="name" />
          </div>
        </>
      )}
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" className="input" required autoComplete="username" />
      </div>
      <div className="field">
        <label htmlFor="password">{mode === 'setup' ? 'Choose a password (10+ characters)' : 'Password'}</label>
        <input id="password" name="password" type="password" className="input" required minLength={mode === 'setup' ? 10 : undefined} autoComplete={mode === 'setup' ? 'new-password' : 'current-password'} />
      </div>
      {mode === 'setup' && (
        <div className="field">
          <label htmlFor="confirm">Type the password again</label>
          <input id="confirm" name="confirm" type="password" className="input" required autoComplete="new-password" />
        </div>
      )}
      {error && <p role="alert" className="admin-error">{error}</p>}
      <button type="submit" className="btn btn-dark" disabled={busy}>
        {busy ? 'Please wait…' : mode === 'setup' ? 'Create admin account' : 'Sign in'}
      </button>
    </form>
  );
}
