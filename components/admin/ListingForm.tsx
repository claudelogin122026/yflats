'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { AdminListing } from '@/lib/listings';
import { colors } from '@/lib/site';
import { call } from './api';

type Options = { TENURES: string[]; TYPES: string[]; STATUSES: string[]; QUALIFIERS: string[]; EPC: string[]; BANDS: string[] };

function Field({ label, name, hint, children }: { label: string; name: string; hint?: string; children?: React.ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={`f-${name}`}>{label}</label>
      {children}
      {hint && <span className="admin-hint">{hint}</span>}
    </div>
  );
}

function Select({ name, options, value, onChange, blank }: { name: string; options: string[]; value?: string; onChange?: (v: string) => void; blank?: string }) {
  return (
    <select id={`f-${name}`} name={name} className="input" defaultValue={onChange ? undefined : value ?? ''} value={onChange ? value : undefined} onChange={onChange ? (e) => onChange(e.target.value) : undefined} required>
      <option value="" disabled>
        {blank ?? 'Choose…'}
      </option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export default function ListingForm({ options, areas, listing }: { options: Options; areas: { slug: string; name: string }[]; listing?: AdminListing }) {
  const l = listing;
  const router = useRouter();
  const m = l?.material;
  const [tenure, setTenure] = useState<string>(l?.tenure ?? '');
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const intent = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value ?? 'save';
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? '');
    const published = intent === 'publish' ? true : intent === 'unpublish' || intent === 'draft' ? false : Boolean(l?.published);
    const body = {
      title: g('title'), street: g('street'), area: g('area'), postcode: g('postcode'),
      price: g('price').replace(/[£,\s]/g, ''), priceQualifier: g('priceQualifier'), type: g('type'),
      bedrooms: g('bedrooms'), bathrooms: g('bathrooms'), receptions: g('receptions'), sizeSqFt: g('sizeSqFt'),
      tenure: g('tenure'), councilTaxBand: g('councilTaxBand'), epc: g('epc'), status: g('status'), tag: g('tag'), color: g('color'),
      summary: g('summary'), description: g('description'), features: g('features'),
      material: {
        parking: g('parking'), heating: g('heating'), broadband: g('broadband'), floodRisk: g('floodRisk'),
        chain: g('chain'), garden: g('garden'), construction: g('construction'),
        lease: { yearsRemaining: g('yearsRemaining'), groundRent: g('groundRent'), serviceCharge: g('serviceCharge') },
      },
      published,
    };
    setBusy(true);
    setErrors([]);
    setSaved('');
    const res = await call(l ? `/api/admin/listings/${l.id}` : '/api/admin/listings', l ? 'PUT' : 'POST', body);
    setBusy(false);
    if (!res.ok) {
      setErrors((res.errors as string[]) ?? [res.error ?? 'Could not save']);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (!l) {
      window.location.href = `/admin/listings/${res.id}?created=1`;
      return;
    }
    setSaved(published ? 'Saved. The listing is live on the site.' : 'Saved as a draft. It is not on the site.');
    router.refresh();
  }

  async function onDelete() {
    if (!l) return;
    setBusy(true);
    const res = await call(`/api/admin/listings/${l.id}`, 'DELETE');
    if (res.ok) window.location.href = '/admin';
    else {
      setBusy(false);
      setErrors([res.error ?? 'Could not delete']);
    }
  }

  return (
    <form className="stack admin-form" onSubmit={onSubmit} noValidate style={{ gap: 24 }}>
      {errors.length > 0 && (
        <div role="alert" className="box bg-pink" style={{ padding: 16 }}>
          <strong>Please fix these:</strong>
          <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}
      {saved && (
        <p role="status" className="box bg-green" style={{ padding: 12, fontWeight: 700 }}>
          {saved}
        </p>
      )}

      <section className="box admin-section">
        <h2>The basics</h2>
        <div className="admin-grid">
          <Field label="Listing title" name="title" hint="e.g. 3 bed semi-detached house">
            <input id="f-title" name="title" className="input" defaultValue={l?.title} required maxLength={120} />
          </Field>
          <Field label="Street" name="street" hint="Shown on the site. Leave out the house number if the seller prefers.">
            <input id="f-street" name="street" className="input" defaultValue={l?.street} required maxLength={120} />
          </Field>
          <Field label="Area" name="area">
            <select id="f-area" name="area" className="input" defaultValue={l?.area ?? ''} required>
              <option value="" disabled>
                Choose…
              </option>
              {areas.map((a) => (
                <option key={a.slug} value={a.slug}>
                  {a.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Postcode" name="postcode" hint="Outward code (WV6) or full postcode">
            <input id="f-postcode" name="postcode" className="input" defaultValue={l?.postcode} required maxLength={10} />
          </Field>
          <Field label="Price (£)" name="price">
            <input id="f-price" name="price" className="input" inputMode="numeric" defaultValue={l?.price} required />
          </Field>
          <Field label="Price qualifier" name="priceQualifier">
            <Select name="priceQualifier" options={options.QUALIFIERS} value={l?.priceQualifier} />
          </Field>
          <Field label="Property type" name="type">
            <Select name="type" options={options.TYPES} value={l?.type} />
          </Field>
          <Field label="Status" name="status">
            <Select name="status" options={options.STATUSES} value={l?.status ?? 'For sale'} />
          </Field>
          <Field label="Bedrooms" name="bedrooms">
            <input id="f-bedrooms" name="bedrooms" type="number" min={0} max={20} className="input" defaultValue={l?.bedrooms ?? 2} required />
          </Field>
          <Field label="Bathrooms" name="bathrooms">
            <input id="f-bathrooms" name="bathrooms" type="number" min={0} max={20} className="input" defaultValue={l?.bathrooms ?? 1} required />
          </Field>
          <Field label="Reception rooms" name="receptions">
            <input id="f-receptions" name="receptions" type="number" min={0} max={20} className="input" defaultValue={l?.receptions ?? 1} required />
          </Field>
          <Field label="Size in sq ft (optional)" name="sizeSqFt">
            <input id="f-sizeSqFt" name="sizeSqFt" type="number" min={0} className="input" defaultValue={l?.sizeSqFt} />
          </Field>
          <Field label="Label (optional)" name="tag">
            <select id="f-tag" name="tag" className="input" defaultValue={l?.tag ?? ''}>
              <option value="">None</option>
              <option value="New">New</option>
              <option value="Reduced">Reduced</option>
            </select>
          </Field>
          <Field label="Card colour (shown until photos are added)" name="color">
            <select id="f-color" name="color" className="input" defaultValue={l?.color ?? 'blue'}>
              {colors.map((c) => (
                <option key={c} value={c}>
                  {c[0].toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </section>

      <section className="box admin-section">
        <h2>Description</h2>
        <Field label="Short summary (one line, shown on cards and in search results)" name="summary">
          <input id="f-summary" name="summary" className="input" defaultValue={l?.summary} required maxLength={200} />
        </Field>
        <Field label="Full description" name="description">
          <textarea id="f-description" name="description" className="input" rows={8} defaultValue={l?.description} required />
        </Field>
        <Field label="Key features (one per line)" name="features">
          <textarea id="f-features" name="features" className="input" rows={5} defaultValue={l?.features.join('\n')} />
        </Field>
      </section>

      <section className="box admin-section">
        <h2>Material information</h2>
        <p className="muted" style={{ fontSize: 14 }}>
          UK rules require these on every listing. Check them with the seller and the documents before putting the listing live.
        </p>
        <div className="admin-grid">
          <Field label="Tenure" name="tenure">
            <Select name="tenure" options={options.TENURES} value={tenure} onChange={setTenure} />
          </Field>
          <Field label="Council tax band" name="councilTaxBand">
            <Select name="councilTaxBand" options={options.BANDS} value={l?.councilTaxBand} />
          </Field>
          <Field label="EPC rating" name="epc">
            <Select name="epc" options={options.EPC} value={l?.epc} />
          </Field>
          <Field label="Parking" name="parking">
            <input id="f-parking" name="parking" className="input" defaultValue={m?.parking} placeholder="e.g. Driveway for 2 cars" />
          </Field>
          <Field label="Heating" name="heating">
            <input id="f-heating" name="heating" className="input" defaultValue={m?.heating} placeholder="e.g. Gas central heating" />
          </Field>
          <Field label="Broadband" name="broadband">
            <input id="f-broadband" name="broadband" className="input" defaultValue={m?.broadband} placeholder="e.g. Ultrafast, up to 1000 Mbps (Ofcom)" />
          </Field>
          <Field label="Flood risk" name="floodRisk">
            <input id="f-floodRisk" name="floodRisk" className="input" defaultValue={m?.floodRisk} placeholder="e.g. Very low (GOV.UK)" />
          </Field>
          <Field label="Chain" name="chain">
            <input id="f-chain" name="chain" className="input" defaultValue={m?.chain} placeholder="e.g. No onward chain" />
          </Field>
          <Field label="Garden (optional)" name="garden">
            <input id="f-garden" name="garden" className="input" defaultValue={m?.garden} />
          </Field>
          <Field label="Construction" name="construction">
            <input id="f-construction" name="construction" className="input" defaultValue={m?.construction} placeholder="e.g. Standard brick and tile" />
          </Field>
        </div>
        {tenure && tenure !== 'Freehold' && (
          <div className="admin-grid" style={{ marginTop: 8 }}>
            <Field label="Lease years remaining" name="yearsRemaining">
              <input id="f-yearsRemaining" name="yearsRemaining" className="input" defaultValue={m?.lease?.yearsRemaining} placeholder="e.g. 112 years" />
            </Field>
            <Field label="Ground rent" name="groundRent">
              <input id="f-groundRent" name="groundRent" className="input" defaultValue={m?.lease?.groundRent} placeholder="e.g. £250 a year" />
            </Field>
            <Field label="Service charge" name="serviceCharge">
              <input id="f-serviceCharge" name="serviceCharge" className="input" defaultValue={m?.lease?.serviceCharge} placeholder="e.g. £1,200 a year" />
            </Field>
          </div>
        )}
      </section>

      <div className="admin-actions">
        {l?.published ? (
          <>
            <button type="submit" value="save" className="btn btn-dark" disabled={busy}>
              {busy ? 'Saving…' : 'Save changes'}
            </button>
            <button type="submit" value="unpublish" className="btn" disabled={busy}>
              Take off the site
            </button>
          </>
        ) : (
          <>
            <button type="submit" value="publish" className="btn bg-green" disabled={busy}>
              {busy ? 'Saving…' : 'Save and put live'}
            </button>
            <button type="submit" value="draft" className="btn" disabled={busy}>
              Save as draft
            </button>
          </>
        )}
        {l && (
          <span style={{ marginLeft: 'auto' }}>
            {confirmDelete ? (
              <>
                <strong>Delete this listing and its photos for good?</strong>{' '}
                <button type="button" className="btn bg-pink" onClick={onDelete} disabled={busy}>
                  Yes, delete
                </button>{' '}
                <button type="button" className="btn" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <button type="button" className="btn" onClick={() => setConfirmDelete(true)}>
                Delete listing
              </button>
            )}
          </span>
        )}
      </div>
    </form>
  );
}
