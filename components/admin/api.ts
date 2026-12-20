'use client';

/** Calls an admin API and returns { ok, error? }. Sends the user to sign in when the session has ended. */
export async function call(url: string, method: string, body?: unknown): Promise<{ ok: boolean; error?: string; [k: string]: unknown }> {
  try {
    const res = await fetch(url, {
      method,
      headers: body instanceof Blob ? { 'Content-Type': body.type } : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : body instanceof Blob ? body : JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({ ok: false, error: `Error ${res.status}` }));
    if (res.status === 401 && !url.includes('/login') && !url.includes('/password')) {
      window.location.href = '/admin/login';
    }
    return data;
  } catch {
    return { ok: false, error: 'Network problem. Check your connection and try again.' };
  }
}
