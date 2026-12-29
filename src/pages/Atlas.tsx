import { useSearchParams } from 'react-router-dom';
import PlaceCard from '../components/PlaceCard';
import { useApp } from '../context/AppState';
import { places } from '../data';

export default function Atlas() {
  const { t } = useApp();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const region = params.get('region') ?? '';
  const category = params.get('category') ?? '';
  const unesco = params.get('unesco') ?? '';

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // Uzbek apostrophes are typed in several ways, so ignore them when matching.
  const normalize = (s: string) => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, '');
  const results = places.filter(
    (p) =>
      (!region || p.region === region) &&
      (!category || p.category === category) &&
      (!unesco || p.unesco === unesco) &&
      normalize(Object.values(p.name).join(' ')).includes(normalize(q.trim())),
  );

  const select = (key: string, value: string, label: string, all: string, options: [string, string][]) => (
    <select aria-label={label} value={value} onChange={(e) => setFilter(key, e.target.value)}>
      <option value="">{all}</option>
      {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
    </select>
  );
  const used = (key: 'region' | 'category' | 'unesco') => [...new Set(places.map((p) => p[key]))];

  return (
    <div className="wrap section">
      <h1>{t.atlasTitle}</h1>
      <p>{t.atlasText}</p>
      <div className="filters">
        <input type="search" value={q} placeholder={t.search} aria-label={t.search} onChange={(e) => setFilter('q', e.target.value)} />
        {select('region', region, t.region, t.allRegions, used('region').map((v) => [v, t.regions[v as keyof typeof t.regions]]))}
        {select('category', category, t.category, t.allCategories, used('category').map((v) => [v, t.categories[v]]))}
        {select('unesco', unesco, t.unescoFilter, t.allStatuses, used('unesco').map((v) => [v, t.unesco[v as keyof typeof t.unesco]]))}
      </div>
      <p className="meta" aria-live="polite">{results.length} {t.found}</p>
      {results.length ? (
        <div className="grid">{results.map((p) => <PlaceCard key={p.id} place={p} />)}</div>
      ) : (
        <div className="empty">
          <p>{t.empty}</p>
          <button className="btn ghost" onClick={() => setParams({})}>{t.reset}</button>
        </div>
      )}
    </div>
  );
}
