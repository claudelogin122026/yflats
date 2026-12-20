'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { call } from './api';

const MAX_EDGE = 1600;
const MAX_BYTES = 1_700_000;

/** Shrinks a photo in the browser so it uploads quickly and fits the database limit. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  for (const q of [0.82, 0.72, 0.6, 0.5]) {
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', q));
    if (blob && blob.size <= MAX_BYTES) return blob;
  }
  throw new Error('too large');
}

export default function PhotoManager({ listingId, initial }: { listingId: number; initial: string[] }) {
  const [photos, setPhotos] = useState(initial);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError('');
    const list = [...files];
    for (let i = 0; i < list.length; i++) {
      setStatus(`Uploading ${i + 1} of ${list.length}…`);
      try {
        const blob = await shrink(list[i]);
        const res = await call(`/api/admin/listings/${listingId}/photos`, 'POST', blob);
        if (!res.ok) {
          setError(`${list[i].name}: ${res.error}`);
          break;
        }
        setPhotos((p) => [...p, String(res.id)]);
      } catch {
        setError(`${list[i].name}: couldn't read this image. Use a JPEG, PNG or WebP photo.`);
        break;
      }
    }
    setStatus('');
    setBusy(false);
    if (input.current) input.current.value = '';
    router.refresh();
  }

  async function move(id: string, direction: 'up' | 'down') {
    const i = photos.indexOf(id);
    const j = direction === 'up' ? i - 1 : i + 1;
    if (j < 0 || j >= photos.length) return;
    const next = [...photos];
    [next[i], next[j]] = [next[j], next[i]];
    setPhotos(next);
    const res = await call(`/api/admin/photos/${id}`, 'PATCH', { direction });
    if (!res.ok) {
      setPhotos(photos);
      setError(res.error ?? 'Could not move the photo');
    }
  }

  async function remove(id: string) {
    const before = photos;
    setPhotos(photos.filter((p) => p !== id));
    const res = await call(`/api/admin/photos/${id}`, 'DELETE');
    if (!res.ok) {
      setPhotos(before);
      setError(res.error ?? 'Could not delete the photo');
    }
    router.refresh();
  }

  return (
    <section className="box admin-section" style={{ marginBottom: 24 }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <h2>Photos</h2>
          <p className="muted" style={{ fontSize: 14 }}>The first photo is the main one on cards and at the top of the listing. Photos are resized before upload.</p>
        </div>
        <label className={`btn bg-yellow ${busy ? 'is-busy' : ''}`}>
          {busy ? status || 'Working…' : '+ Add photos'}
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden disabled={busy} onChange={(e) => upload(e.target.files)} />
        </label>
      </div>
      {error && <p role="alert" className="admin-error">{error}</p>}
      {photos.length ? (
        <ol className="admin-photos">
          {photos.map((id, i) => (
            <li key={id} className="admin-photo">
              <img src={`/media/${id}`} alt={`Photo ${i + 1}`} />
              {i === 0 && <span className="tag bg-yellow admin-photo-main">Main</span>}
              <div className="admin-photo-tools">
                <button type="button" className="btn admin-btn-sm" onClick={() => move(id, 'up')} disabled={i === 0} aria-label={`Move photo ${i + 1} earlier`}>
                  ←
                </button>
                <button type="button" className="btn admin-btn-sm" onClick={() => move(id, 'down')} disabled={i === photos.length - 1} aria-label={`Move photo ${i + 1} later`}>
                  →
                </button>
                <button type="button" className="btn admin-btn-sm" onClick={() => remove(id)} aria-label={`Delete photo ${i + 1}`}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="muted" style={{ marginTop: 12 }}>No photos yet.</p>
      )}
    </section>
  );
}
