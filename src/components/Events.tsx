import { useEffect, useState } from 'react';
import { cityById, eventCityId, zoneById, type City } from '../data/cities';
import { EVENT_ICON, eventDates, eventTiming, upcomingEvents, type SabaiEvent } from '../data/events';

/** Small pop-up at the top: emoji + name + "In 4 days". Auto-hides; never shown twice for the same event. */
export function EventToast({ event, onOpen, onDismiss }: { event: SabaiEvent; onOpen: () => void; onDismiss: () => void }) {
  const t = eventTiming(event);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const hide = window.setTimeout(() => setLeaving(true), 10_000);
    return () => window.clearTimeout(hide);
  }, []);
  useEffect(() => {
    if (!leaving) return;
    const done = window.setTimeout(onDismiss, 350);
    return () => window.clearTimeout(done);
  }, [leaving, onDismiss]);

  return (
    <div className={`event-toast ${leaving ? 'is-leaving' : ''}`} role="status">
      <button className="event-toast__main" onClick={onOpen}>
        <span className="event-toast__emoji" aria-hidden>
          {EVENT_ICON}
        </span>
        <span className="event-toast__text">
          <span className="event-toast__kicker">Limited-time event</span>
          <strong>
            {event.name} {event.emoji}
          </strong>
          <small>
            <b className={t.live ? 'is-live' : ''}>{t.label}</b> · {zoneById(event.town ?? '')?.name ?? cityById(eventCityId(event))?.name}
          </small>
        </span>
      </button>
      <button className="event-toast__x" onClick={() => setLeaving(true)} aria-label="Dismiss">
        ×
      </button>
    </div>
  );
}

interface SheetProps {
  city: City;
  selected: SabaiEvent | null;
  onSelect: (e: SabaiEvent | null) => void;
  onShowOnMap: (e: SabaiEvent) => void;
  onMakePlan: (e: SabaiEvent) => void;
  onClose: () => void;
}

/** "Big events" list, and each event's page. */
export function EventsSheet({ city, selected, onSelect, onShowOnMap, onMakePlan, onClose }: SheetProps) {
  if (selected) return <EventDetail event={selected} onBack={() => onSelect(null)} onShowOnMap={onShowOnMap} onMakePlan={onMakePlan} />;
  const list = upcomingEvents().filter((e) => eventCityId(e) === city.id);
  return (
    <div className="card sheet events-sheet" role="dialog" aria-label="Big events">
      <button className="card__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <div className="events-sheet__hero">
        <span className="plans-sheet__kicker">{city.name} · What’s on</span>
        <h2>Big events & festivals {EVENT_ICON}</h2>
        <p>{(city.country ?? 'thailand') === 'thailand' ? 'The parties and Thai traditions worth planning your trip around.' : 'The festivals, markets and big nights worth planning your trip around.'}</p>
      </div>
      <div className="card__body">
        {list.length === 0 && (
          <p className="empty">
            No big events listed for {city.name} yet. Ask what’s on in our Telegram, Sabai Paradise.
          </p>
        )}
        <ul className="event-list">
          {list.map((e) => {
            const t = eventTiming(e);
            return (
              <li key={e.id}>
                <button className={`event-row event-row--${e.kind}`} onClick={() => onSelect(e)}>
                  <span className="event-row__emoji">{e.emoji}</span>
                  <span className="event-row__body">
                    <span className={`event-row__when ${t.live ? 'is-live' : ''}`}>
                      {t.live ? '● ' : ''}
                      {t.label}
                    </span>
                    <span className="event-row__name">{e.name}</span>
                    <span className="event-row__meta">
                      📅 {eventDates(e)}
                      {!e.confirmed && !e.dateText && ' (expected)'}
                    </span>
                    <span className="event-row__meta">📍 {zoneById(e.town ?? '')?.name ?? `All over ${city.name}`}</span>
                  </span>
                  <span className="place-row__chev">›</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="fine-print">Dates come from organisers and local guides; we update them as they’re announced. Always double-check before you travel.</p>
      </div>
    </div>
  );
}

function EventDetail({ event: e, onBack, onShowOnMap, onMakePlan }: { event: SabaiEvent; onBack: () => void; onShowOnMap: (e: SabaiEvent) => void; onMakePlan: (e: SabaiEvent) => void }) {
  const t = eventTiming(e);
  return (
    <div className="card sheet event-detail" role="dialog" aria-label={e.name}>
      <button className="card__close card__close--back" onClick={onBack} aria-label="Back to events">
        ‹
      </button>
      <div className={`event-detail__hero event-detail__hero--${e.kind}`}>
        <span className="event-detail__emoji">{e.emoji}</span>
        <span className="plans-sheet__kicker">
          {EVENT_ICON} Limited-time event · {t.live ? '● Happening now' : t.label}
        </span>
        <h2>{e.name}</h2>
        <p>
          📅 {eventDates(e)}
          {!e.confirmed && !e.dateText && ' · expected, to be confirmed'}
        </p>
        <p>📍 {e.where}</p>
      </div>
      <div className="card__body">
        <p className="plan-detail__details">{e.about}</p>
        <div className="pill-row">
          <button className="pill-btn pill-btn--hot" onClick={() => onMakePlan(e)}>
            🙋 Find people to go with
          </button>
          <button className="pill-btn" onClick={() => onShowOnMap(e)}>
            🗺️ Show on map
          </button>
        </div>
        {e.tips.length > 0 && (
          <section className="section">
            <h3 className="section__title">💡 Good to know</h3>
            <ul className="tips">
              {e.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        )}
        <a className="google-link" href={e.source.url} target="_blank" rel="noreferrer">
          <span>
            <strong>Dates & details</strong>
            <small>{e.source.label}</small>
          </span>
          <span aria-hidden>↗</span>
        </a>
      </div>
    </div>
  );
}
