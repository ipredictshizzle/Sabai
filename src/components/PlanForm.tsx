import { useMemo, useState } from 'react';
import type { Zone } from '../data/phuketZones';
import { townsOf, zoneById, type City } from '../data/cities';
import type { Place } from '../lib/places';
import { createPlan, isoToThaiInput, quickTimes, thaiInputToIso } from '../lib/plans';
import { activeLand } from '../lib/land';
import { t, useLang } from '../i18n';

interface Props {
  city: City;
  /** Prefill from where the person was looking. */
  zone: Zone | null;
  place: Place | null;
  /** From an event: suggested title, town and start time. */
  preset?: { title: string; townId: string | null; startIso?: string } | null;
  onCreated: (planId: string) => void;
  onClose: () => void;
}

const IDEAS: { emoji: string; text: string }[] = [
  { emoji: '🍻', text: 'Drinks' },
  { emoji: '🍜', text: 'Dinner' },
  { emoji: '🥊', text: 'Muay Thai session' },
  { emoji: '🏋️', text: 'Gym session' },
  { emoji: '🏖️', text: 'Beach day' },
  { emoji: '🌅', text: 'Sunset' },
  { emoji: '🛵', text: 'Bike trip' },
  { emoji: '🎉', text: 'Night out' },
  { emoji: '☕', text: 'Coffee' },
];

export default function PlanForm({ city, zone, place, preset, onCreated, onClose }: Props) {
  useLang();
  const TOWNS = townsOf(city);
  const startTown = zone ? (zone.level === 'town' ? zone : zoneById(zone.townId ?? '')) : undefined;
  const [townId, setTownId] = useState(preset?.townId ?? startTown?.id ?? TOWNS[0].id);
  const [title, setTitle] = useState(preset?.title ?? '');
  const [details, setDetails] = useState('');
  const times = useMemo(() => quickTimes(), []);
  const [when, setWhen] = useState(preset?.startIso ?? times[1]?.iso ?? times[0].iso);
  const [max, setMax] = useState('');
  const [state, setState] = useState<{ status: 'idle' | 'saving' } | { status: 'error'; message: string }>({ status: 'idle' });

  const where = preset ? null : (place?.name ?? (zone && zone.level === 'spot' ? zone.name : null));

  function pickIdea(text: string) {
    setTitle(where ? t('{idea} at {place}', { idea: t(text), place: where }) : t('{idea} in {place}', { idea: t(text), place: zoneById(townId)?.name ?? city.name }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const tt = title.trim();
    if (tt.length < 3) return setState({ status: 'error', message: t('Give your plan a short title, like “Drinks on Bangla Road”.') });
    if (new Date(when).getTime() < Date.now() - 15 * 60 * 1000) return setState({ status: 'error', message: t('Pick a time that hasn’t passed yet.') });
    setState({ status: 'saving' });
    const spot = !preset && zone?.level === 'spot' ? zone : null;
    const fromPlace = preset ? null : place;
    const centre = fromPlace ? [fromPlace.lng, fromPlace.lat] : spot ? spot.center : null;
    try {
      const id = await createPlan({
        title: tt.slice(0, 80),
        details: details.trim().slice(0, 500) || undefined,
        zone_id: townId,
        category: fromPlace?.category ?? null,
        place_id: fromPlace?.id ?? spot?.id ?? null,
        place_name: where,
        lng: centre?.[0] ?? null,
        lat: centre?.[1] ?? null,
        starts_at: when,
        max_people: max ? Math.min(100, Math.max(2, Number(max))) : null,
      });
      onCreated(id);
    } catch (err) {
      setState({ status: 'error', message: (err as Error).message });
    }
  }

  return (
    <div className="modal" role="dialog" aria-label={t('Make a plan')} onClick={onClose}>
      <form className="modal__card plan-form" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <button type="button" className="card__close" onClick={onClose} aria-label={t('Close')}>
          ×
        </button>
        <div className="plan-form__head">
          <span className="plan-form__badge">🙋 {t('New plan')}</span>
          <h2>{t('What are you up to?')}</h2>
          <p>
            {t('Post it and people nearby can join you.')}
            {where && (
              <>
                {' '}
                {t('Meeting at')} <strong>{where}</strong>.
              </>
            )}
          </p>
        </div>

        <div className="idea-row">
          {IDEAS.map((i) => (
            <button type="button" key={i.text} className="idea" onClick={() => pickIdea(i.text)}>
              {i.emoji} {t(i.text)}
            </button>
          ))}
        </div>

        <label className="field">
          <span>{t('Title')}</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder={t('e.g. Drinks on Bangla Road')} required />
        </label>

        <div className="field">
          <span>{t('When ({country} time)', { country: activeLand().name === 'United Kingdom' ? t('UK') : t(activeLand().name) })}</span>
          <div className="time-row">
            {times.map((tm) => (
              <button type="button" key={tm.label} className={`idea ${when === tm.iso ? 'is-active' : ''}`} onClick={() => setWhen(tm.iso)}>
                {t(tm.label)}
              </button>
            ))}
          </div>
          <input type="datetime-local" value={isoToThaiInput(when)} onChange={(e) => e.target.value && setWhen(thaiInputToIso(e.target.value))} required />
        </div>

        {!where && (
          <label className="field">
            <span>{t('Where')}</span>
            <select value={townId} onChange={(e) => setTownId(e.target.value)}>
              {TOWNS.map((tw) => (
                <option key={tw.id} value={tw.id}>
                  {tw.emoji} {tw.name}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="field">
          <span>
            {t('Details')} <em>({t('optional')})</em>
          </span>
          <textarea value={details} onChange={(e) => setDetails(e.target.value)} maxLength={500} rows={2} placeholder={t('Meeting point, what to bring, who it’s for…')} />
        </label>

        <label className="field field--inline">
          <span>
            {t('Max people')} <em>({t('optional')})</em>
          </span>
          <input type="number" min={2} max={100} inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value)} placeholder={t('No limit')} />
        </label>

        {state.status === 'error' && <p className="form-error">{state.message}</p>}
        <button className="btn btn--sunset" type="submit" disabled={state.status === 'saving'}>
          {state.status === 'saving' ? t('Posting…') : `${t('Post plan')} 🚀`}
        </button>
        <p className="fine-print">{t('Plans are public. Meet in busy public places and look after each other.')}</p>
      </form>
    </div>
  );
}
