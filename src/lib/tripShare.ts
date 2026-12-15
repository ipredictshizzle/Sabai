// Trips and votes sent in chats. They're ordinary messages with a readable first line
// (so chat previews make sense) and a small tagged payload the app turns into a card.

import { cityById } from '../data/cities';
import { landById, landOf } from '../data/lands';
import type { Idea } from '../data/ideas';
import type { Trip } from './surprise';

const TAG = /\n?⟦sabai:(trip|poll|vote)⟧(\{.*\})\s*$/s;

export interface SharedTrip {
  /** City id. */
  c: string;
  /** Idea ids per day. */
  d: string[][];
}
export interface SharedPoll {
  id: string;
  o: SharedTrip[];
}
export interface SharedVote {
  p: string;
  o: number;
}

export type Parsed =
  | { kind: 'text'; text: string }
  | { kind: 'trip'; text: string; trip: SharedTrip }
  | { kind: 'poll'; text: string; poll: SharedPoll }
  | { kind: 'vote'; text: string; vote: SharedVote };

export function parseMessage(body: string): Parsed {
  const m = body.match(TAG);
  if (!m) return { kind: 'text', text: body };
  const text = body.slice(0, m.index).trim();
  try {
    const data = JSON.parse(m[2]);
    if (m[1] === 'trip') return { kind: 'trip', text, trip: data };
    if (m[1] === 'poll') return { kind: 'poll', text, poll: data };
    return { kind: 'vote', text, vote: data };
  } catch {
    return { kind: 'text', text: body };
  }
}

const compact = (t: Trip): SharedTrip => ({ c: t.city.id, d: t.days.map((d) => d.stops.map((s) => s.idea.id)) });

function place(c: string) {
  const city = cityById(c);
  const land = landById(landOf(city));
  return `${city?.name ?? c} ${land.flag}`;
}

function fit(head: string, tag: string, data: object, shrink: () => boolean): string {
  for (let i = 0; i < 10; i++) {
    const body = `${head}\n⟦sabai:${tag}⟧${JSON.stringify(data)}`;
    if (body.length <= 1000 || !shrink()) return body.slice(0, 1000);
  }
  return `${head}\n⟦sabai:${tag}⟧${JSON.stringify(data)}`.slice(0, 1000);
}

export function tripMessage(t: Trip): string {
  const s = compact(t);
  return fit(`🎲 Surprise trip: ${place(s.c)}, ${s.d.length === 1 ? 'a day trip' : `${s.d.length} days`}`, 'trip', s, () => (s.d.length > 1 ? (s.d.pop(), true) : false));
}

export function pollMessage(trips: Trip[]): string {
  const poll: SharedPoll = { id: Math.random().toString(36).slice(2, 8), o: trips.map(compact) };
  return fit(`🗳️ Vote: where should we go? ${poll.o.map((o) => place(o.c)).join(' / ')}`, 'poll', poll, () => {
    const longest = poll.o.reduce((a, b) => (a.d.length >= b.d.length ? a : b));
    return longest.d.length > 1 ? (longest.d.pop(), true) : false;
  });
}

export function voteMessage(poll: SharedPoll, option: number): string {
  return `🗳️ Voted for ${place(poll.o[option].c)}\n⟦sabai:vote⟧${JSON.stringify({ p: poll.id, o: option } satisfies SharedVote)}`;
}

/** The ideas of a shared trip, day by day (unknown ids are skipped). */
export function tripIdeas(t: SharedTrip): Idea[][] {
  const city = cityById(t.c);
  const byId = new Map((city?.ideas ?? []).map((i) => [i.id, i]));
  return t.d.map((day) => day.map((id) => byId.get(id)).filter((i): i is Idea => Boolean(i)));
}
