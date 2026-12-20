'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { call } from './api';

export default function EnquiryActions({ id, status, replyHref }: { id: number; status: string; replyHref?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');

  async function run(method: string, body?: unknown) {
    setBusy(true);
    const res = await call(`/api/admin/enquiries/${id}`, method, body);
    setBusy(false);
    if (!res.ok) return setError(res.error ?? 'Something went wrong');
    router.refresh();
  }

  return (
    <div className="row" style={{ gap: 8, marginTop: 14 }}>
      {replyHref && (
        <a href={replyHref} className="btn admin-btn-sm btn-dark">
          Reply by email
        </a>
      )}
      {status === 'new' ? (
        <button type="button" className="btn admin-btn-sm bg-green" disabled={busy} onClick={() => run('PATCH', { status: 'handled' })}>
          Mark as handled
        </button>
      ) : (
        <button type="button" className="btn admin-btn-sm" disabled={busy} onClick={() => run('PATCH', { status: 'new' })}>
          Move back to new
        </button>
      )}
      {confirm ? (
        <>
          <button type="button" className="btn admin-btn-sm bg-pink" disabled={busy} onClick={() => run('DELETE')}>
            Yes, delete
          </button>
          <button type="button" className="btn admin-btn-sm" onClick={() => setConfirm(false)}>
            Cancel
          </button>
        </>
      ) : (
        <button type="button" className="btn admin-btn-sm" onClick={() => setConfirm(true)}>
          Delete
        </button>
      )}
      {error && <span className="admin-error">{error}</span>}
    </div>
  );
}
