import { useState } from 'react';
import { zoneById } from '../data/cities';
import { ideaThumb } from '../lib/localPhotos';

/** A small photo of an idea (the landmark itself, or the town it's in), with its emoji on top. */
export default function IdeaThumb({ idea, className = 'fidea' }: { idea: { id: string; zone: string; emoji: string }; className?: string }) {
  const src = ideaThumb(idea, (z) => zoneById(z)?.townId);
  const [broken, setBroken] = useState(false);
  if (!src || broken) return <span className={`${className}__emoji`}>{idea.emoji}</span>;
  return (
    <span className="fidea__thumb">
      <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />
      <span>{idea.emoji}</span>
    </span>
  );
}
