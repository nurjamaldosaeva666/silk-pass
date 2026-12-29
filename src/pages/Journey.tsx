import { useState } from 'react';
import { Link } from 'react-router-dom';
import PlaceCard from '../components/PlaceCard';
import { useApp } from '../context/AppState';
import { placeById } from '../data';
import { routeTemplates } from '../data/routes';

export default function Journey() {
  const { t, locale, route, setRoute, saved } = useApp();
  const [copyState, setCopyState] = useState<'' | 'copied' | 'copyFailed'>('');
  const dayLabel = (i: number) => (locale === 'en' ? `${t.day} ${i + 1}` : `${i + 1}-${t.day}`);

  const load = (days: number) => {
    if (route.some((d) => d.length) && !window.confirm(t.replace)) return;
    setRoute(routeTemplates[days]);
  };

  // Moving past the edge of a day carries the stop into the neighbouring day.
  const move = (day: number, index: number, step: -1 | 1) => {
    const next = route.map((d) => [...d]);
    const [id] = next[day].splice(index, 1);
    const target = index + step;
    if (target >= 0 && target <= next[day].length) next[day].splice(target, 0, id);
    else if (step < 0) next[day - 1].push(id);
    else next[day + 1].unshift(id);
    setRoute(next);
  };

  const remove = (id: string) => setRoute(route.map((d) => d.filter((x) => x !== id)));

  const copy = async () => {
    const text = route
      .map((d, i) => `${dayLabel(i)}: ${d.map((id) => placeById.get(id)?.name[locale]).join(', ')}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopyState('copied');
    } catch {
      setCopyState('copyFailed');
    }
    setTimeout(() => setCopyState(''), 2500);
  };

  return (
    <div className="wrap section">
      <h1>{t.journeyTitle}</h1>
      <p>{t.journeyText}</p>
      <p className="meta">{t.template}</p>
      <div className="actions">
        {Object.keys(routeTemplates).map((n) => (
          <button key={n} className="btn navy" onClick={() => load(Number(n))}>{n} {t.days}</button>
        ))}
      </div>

      {route.length === 0 ? (
        <p className="empty">{t.routeEmpty} <Link to="/atlas">{t.explore} →</Link></p>
      ) : (
        <>
          {route.map((day, d) => (
            <section key={d} className="day">
              <h2>{dayLabel(d)}</h2>
              <ol>
                {day.map((id, i) => {
                  const place = placeById.get(id);
                  if (!place) return null;
                  return (
                    <li key={id}>
                      <div>
                        <Link to={`/place/${place.slug}`}>{place.name[locale]}</Link>
                        <span className="meta">{t.regions[place.region]}</span>
                      </div>
                      <div className="stop-actions">
                        <button aria-label={t.up} title={t.up} disabled={d === 0 && i === 0} onClick={() => move(d, i, -1)}>↑</button>
                        <button aria-label={t.down} title={t.down} disabled={d === route.length - 1 && i === day.length - 1} onClick={() => move(d, i, 1)}>↓</button>
                        <button aria-label={t.remove} title={t.remove} onClick={() => remove(id)}>✕</button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
          <div className="actions">
            <button className="btn gold" onClick={copy}>{copyState ? t[copyState] : t.copy}</button>
            <button className="btn ghost" onClick={() => setRoute([...route, []])}>+ {t.addDay}</button>
            <button className="btn ghost" onClick={() => setRoute([])}>{t.clear}</button>
          </div>
        </>
      )}

      <h2>{t.savedPlaces}</h2>
      <p className="meta">{t.privacy}</p>
      {saved.length ? (
        <div className="grid">
          {saved.map((id) => {
            const place = placeById.get(id);
            return place && <PlaceCard key={id} place={place} />;
          })}
        </div>
      ) : (
        <p>{t.savedEmpty}</p>
      )}
    </div>
  );
}
