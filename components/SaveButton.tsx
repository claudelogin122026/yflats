'use client';

import { useSaved } from './SavedProvider';
import { Heart } from './Icons';

export default function SaveButton({ slug }: { slug: string }) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(slug);
  return (
    <button type="button" className={`btn ${saved ? 'bg-pink' : ''}`} onClick={() => toggle(slug)} aria-pressed={saved}>
      <Heart filled={saved} size={18} /> {saved ? 'Saved' : 'Save property'}
    </button>
  );
}
