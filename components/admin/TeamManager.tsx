'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { call } from './api';

type Member = { id: number; name: string; email: string };

export default function TeamManager({ me, members }: { me: number; members: Member[] }) {
  const router = useRouter();
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string; form: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>, url: string, form: string, okText: string) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = Object.fromEntries(new FormData(el).entries());
    if (form === 'pw' && data.next !== data.confirm) return setMsg({ kind: 'err', text: 'The two new passwords don’t match', form });
    setBusy(true);
    const res = await call(url, 'POST', data);
    setBusy(false);
    if (!res.ok) return setMsg({ kind: 'err', text: res.error ?? 'Something went wrong', form });
    el.reset();
    setMsg({ kind: 'ok', text: okText, form });
    router.refresh();
  }

  async function remove(id: number) {
    setBusy(true);
    const res = await call(`/api/admin/team/${id}`, 'DELETE');
    setBusy(false);
    setConfirmId(null);
    if (!res.ok) setMsg({ kind: 'err', text: res.error ?? 'Could not remove', form: 'list' });
    router.refresh();
  }

  const note = (form: string) =>
    msg?.form === form && (
      <p role={msg.kind === 'err' ? 'alert' : 'status'} className={msg.kind === 'err' ? 'admin-error' : 'admin-ok'}>
        {msg.text}
      </p>
    );

  return (
    <div className="stack" style={{ gap: 24 }}>
      <section className="box admin-section">
        <h2>People with admin access</h2>
        <ul className="admin-list">
          {members.map((m) => (
            <li key={m.id}>
              <div>
                <strong>{m.name}</strong> {m.id === me && <span className="tag bg-yellow">You</span>}
                <div className="muted" style={{ fontSize: 14 }}>{m.email}</div>
              </div>
              {m.id !== me &&
                (confirmId === m.id ? (
                  <span>
                    <button type="button" className="btn admin-btn-sm bg-pink" disabled={busy} onClick={() => remove(m.id)}>
                      Yes, remove
                    </button>{' '}
                    <button type="button" className="btn admin-btn-sm" onClick={() => setConfirmId(null)}>
                      Cancel
                    </button>
                  </span>
                ) : (
                  <button type="button" className="btn admin-btn-sm" onClick={() => setConfirmId(m.id)}>
                    Remove
                  </button>
                ))}
            </li>
          ))}
        </ul>
        {note('list')}
      </section>

      <section className="box admin-section">
        <h2>Add a team member</h2>
        <p className="muted" style={{ fontSize: 14 }}>Give them a starting password in person or by phone, and ask them to change it after signing in.</p>
        <form className="admin-grid" onSubmit={(e) => submit(e, '/api/admin/team', 'add', 'Added. They can now sign in at yflats.com/admin.')}>
          <div className="field">
            <label htmlFor="t-name">Name</label>
            <input id="t-name" name="name" className="input" required />
          </div>
          <div className="field">
            <label htmlFor="t-email">Email</label>
            <input id="t-email" name="email" type="email" className="input" required autoComplete="off" />
          </div>
          <div className="field">
            <label htmlFor="t-password">Starting password (10+ characters)</label>
            <input id="t-password" name="password" type="text" className="input" required minLength={10} autoComplete="off" />
          </div>
          <div className="field" style={{ justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-dark" disabled={busy}>
              Add team member
            </button>
          </div>
        </form>
        {note('add')}
      </section>

      <section className="box admin-section">
        <h2>Change your password</h2>
        <form className="admin-grid" onSubmit={(e) => submit(e, '/api/admin/password', 'pw', 'Password changed. Other devices have been signed out.')}>
          <div className="field">
            <label htmlFor="p-current">Current password</label>
            <input id="p-current" name="current" type="password" className="input" required autoComplete="current-password" />
          </div>
          <div className="field">
            <label htmlFor="p-next">New password (10+ characters)</label>
            <input id="p-next" name="next" type="password" className="input" required minLength={10} autoComplete="new-password" />
          </div>
          <div className="field">
            <label htmlFor="p-confirm">New password again</label>
            <input id="p-confirm" name="confirm" type="password" className="input" required autoComplete="new-password" />
          </div>
          <div className="field" style={{ justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-dark" disabled={busy}>
              Change password
            </button>
          </div>
        </form>
        {note('pw')}
      </section>
    </div>
  );
}
