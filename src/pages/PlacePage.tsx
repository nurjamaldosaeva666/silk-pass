import { useParams } from 'react-router-dom';
import Badges from '../components/Badges';
import Photo from '../components/Photo';
import PlaceActions from '../components/PlaceActions';
import PlaceCard from '../components/PlaceCard';
import { useApp } from '../context/AppState';
import { images, places } from '../data';
import NotFound from './NotFound';

export default function PlacePage() {
  const { slug } = useParams();
  const { t, locale } = useApp();
  const place = places.find((p) => p.slug === slug);
  if (!place) return <NotFound />;

  const image = images[place.id];
  const nearby = places.filter((p) => p.region === place.region && p.id !== place.id).slice(0, 3);

  return (
    <article className="wrap section">
      <p className="meta">{t.regions[place.region]} · {t.categories[place.category]}</p>
      <h1>{place.name[locale]}</h1>
      <Badges place={place} />
      <PlaceActions id={place.id} />

      {image && (
        <figure>
          <Photo id={place.id} alt={place.name[locale]} className="wide" />
          <figcaption>
            <a href={image.sourceUrl} target="_blank" rel="noreferrer">{t.photo}: {image.author} · {image.license}</a>
          </figcaption>
        </figure>
      )}

      <div className="story">
        <div>
          <h2>{t.history}</h2>
          <p className="lead">{place.summary[locale]}</p>
          <h2>{t.dates}</h2>
          <div className="timeline">
            <p>{place.dates[locale]}</p>
            <p className="meta">{t.confidence[place.dateConfidence]}</p>
          </div>
          <p className="note">{t.visit}</p>
        </div>
        <aside className="sources">
          <h2>{t.sources}</h2>
          <ol>
            {place.sources.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <span className="meta">{s.publisherOrAuthor} · {t.accessed} {s.accessedAt}</span>
              </li>
            ))}
          </ol>
          <p className="meta">{t.verified}: {place.lastVerifiedAt}</p>
          <p className="meta">{t.review} {place.singleSource && t.singleSource}</p>
        </aside>
      </div>

      {nearby.length > 0 && (
        <>
          <h2>{t.nearby}</h2>
          <div className="grid">{nearby.map((p) => <PlaceCard key={p.id} place={p} />)}</div>
        </>
      )}
    </article>
  );
}
