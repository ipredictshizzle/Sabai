import { useState } from 'react';
import { cityById } from '../data/cities';
import { landById, landOf } from '../data/lands';
import type { Message } from '../lib/chat';
import type { PublicProfile } from '../lib/social';
import { regionPhotos } from '../lib/localPhotos';
import { DEFAULT_SURPRISE, buildTrip, pickCity, type Trip } from '../lib/surprise';
import { parseMessage, pollMessage, tripIdeas, tripMessage, voteMessage, type SharedPoll, type SharedTrip } from '../lib/tripShare';
import { Avatar } from './AccountSheet';
import { t, useLang } from '../i18n';

/** Latest vote of each person, per poll: pollId → (userId → option). */
export function collectVotes(messages: Pick<Message, 'sender_id' | 'body'>[]) {
  const out = new Map<string, Map<string, number>>();
  for (const m of messages) {
    const p = parseMessage(m.body);
    if (p.kind !== 'vote') continue;
    if (!out.has(p.vote.p)) out.set(p.vote.p, new Map());
    out.get(p.vote.p)!.set(m.sender_id, p.vote.o);
  }
  return out;
}

function Cover({ cityId, small }: { cityId: string; small?: boolean }) {
  useLang();
  const city = cityById(cityId);
  const land = landById(landOf(city));
  const photo = regionPhotos(cityId)[0]?.src ?? (city as { fallbackPhotos?: string[] } | undefined)?.fallbackPhotos?.[0];
  return (
    <div className={`trip-cover ${small ? 'trip-cover--small' : ''}`} style={photo ? { backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(15,17,26,.8)), url("${photo}")` } : undefined}>
      <strong>
        {city?.name ?? cityId} {land.flag}
      </strong>
      {!small && <small>{t(land.name)}</small>}
    </div>
  );
}

export function TripBubble({ trip, onOpenCity }: { trip: SharedTrip; onOpenCity?: (id: string) => void }) {
  useLang();
  const days = tripIdeas(trip);
  return (
    <div className="trip-msg">
      <span className="trip-msg__tag">🎲 {t('Surprise trip')}</span>
      <Cover cityId={trip.c} />
      <ol className="trip-msg__days">
        {days.map((ideas, i) => (
          <li key={i}>
            <b>{t('Day {n}', { n: i + 1 })}</b> {ideas.map((x) => `${x.emoji} ${x.name}`).join(' · ')}
          </li>
        ))}
      </ol>
      {onOpenCity && (
        <button className="mini-btn" onClick={() => onOpenCity(trip.c)}>
          🗺️ {t('See it on the map')}
        </button>
      )}
    </div>
  );
}

export function PollBubble({
  poll,
  votes,
  me,
  people,
  onVote,
  onOpenCity,
}: {
  poll: SharedPoll;
  votes: Map<string, number> | undefined;
  me: string;
  people: Map<string, PublicProfile>;
  onVote: (body: string) => void;
  onOpenCity?: (id: string) => void;
}) {
  useLang();
  const [open, setOpen] = useState<number | null>(null);
  const tally = poll.o.map((_, i) => [...(votes ?? new Map()).entries()].filter(([, o]) => o === i).map(([u]) => u));
  const total = tally.reduce((a, x) => a + x.length, 0);
  const top = Math.max(0, ...tally.map((x) => x.length));
  const mine = votes?.get(me);
  return (
    <div className="trip-msg trip-poll">
      <span className="trip-msg__tag">🗳️ {t('Group vote: where should we go?')}</span>
      {poll.o.map((o, i) => {
        const n = tally[i].length;
        const lead = n > 0 && n === top;
        return (
          <div key={i} className={`poll-opt ${mine === i ? 'is-mine' : ''} ${lead ? 'is-lead' : ''}`}>
            <button className="poll-opt__main" onClick={() => mine !== i && onVote(voteMessage(poll, i))} aria-pressed={mine === i}>
              <Cover cityId={o.c} small />
              <span className="poll-opt__bar" style={{ width: total ? `${(n / total) * 100}%` : 0 }} />
              <span className="poll-opt__count">
                {lead && '👑 '}
                {n === 1 ? t('1 vote') : t('{n} votes', { n })}
                {mine === i && ` · ${t('yours')}`}
              </span>
            </button>
            <span className="poll-opt__who">
              {tally[i].slice(0, 5).map((u) => (
                <Avatar key={u} profile={people.get(u) ?? null} size={20} />
              ))}
              <button className="link-btn" onClick={() => setOpen(open === i ? null : i)}>
                {open === i ? t('Hide plan') : t('See plan')}
              </button>
            </span>
            {open === i && (
              <div className="poll-opt__plan">
                <TripBubble trip={o} onOpenCity={onOpenCity} />
              </div>
            )}
          </div>
        );
      })}
      <small className="trip-poll__hint">{mine === undefined ? t('Tap a place to vote. You can change your vote.') : t('Tap another place to change your vote.')}</small>
    </div>
  );
}

function randomTrips(n: number): Trip[] {
  const out: Trip[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < 40 && out.length < n; i++) {
    const c = pickCity(DEFAULT_SURPRISE);
    if (c && !seen.has(c.id)) {
      seen.add(c.id);
      out.push(buildTrip(c, DEFAULT_SURPRISE));
    }
  }
  return out;
}

/** 🎲 in the chat composer: a surprise trip or a vote for the whole group. */
export function SurpriseComposer({ onPost }: { onPost: (body: string) => void }) {
  useLang();
  const [open, setOpen] = useState(false);
  return (
    <div className="surprise-compose">
      <button type="button" className="chat__dice" aria-label={t('Surprise trip or group vote')} aria-expanded={open} onClick={() => setOpen(!open)}>
        🎲
      </button>
      {open && (
        <div className="surprise-compose__menu" role="menu">
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              const [trip] = randomTrips(1);
              if (trip) onPost(tripMessage(trip));
            }}
          >
            🎲 {t('Surprise trip for all of us')}
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              const ts = randomTrips(3);
              if (ts.length) onPost(pollMessage(ts));
            }}
          >
            🗳️ {t('Vote between 3 surprise trips')}
          </button>
        </div>
      )}
    </div>
  );
}
