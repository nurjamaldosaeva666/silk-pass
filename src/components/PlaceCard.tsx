import { Link } from 'react-router-dom';
import { useApp } from '../context/AppState';
import type { Place } from '../types';
import Badges from './Badges';
import Photo from './Photo';
import PlaceActions from './PlaceActions';

export default function PlaceCard({ place }: { place: Place }) {
  const { t, locale } = useApp();
  return (
    <article className="card">
      <Link to={`/place/${place.slug}`} className="card-link">
        <Photo id={place.id} alt={place.name[locale]} />
        <p className="meta">{t.regions[place.region]} · {t.categories[place.category]}</p>
        <h3>{place.name[locale]}</h3>
        <p className="clamp">{place.summary[locale]}</p>
      </Link>
      <Badges place={place} />
      <PlaceActions id={place.id} />
    </article>
  );
}
