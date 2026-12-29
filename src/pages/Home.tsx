import { Link } from 'react-router-dom';
import PlaceCard from '../components/PlaceCard';
import Services from '../components/Services';
import { useApp } from '../context/AppState';
import { images, placeById, places } from '../data';

const featured = ['samarkand-registan', 'bukhara-kalyan-minaret', 'khiva-itchan-kala', 'samarkand-bibi-khanym', 'karakalpakstan-ayaz-kala', 'bukhara-samanid-mausoleum'];
const regions = ['tashkent', 'samarkand', 'bukhara', 'khorezm', 'karakalpakstan', 'kashkadarya'] as const;

export default function Home() {
  const { t } = useApp();
  return (
    <>
      <section className="hero" style={images.hero && { backgroundImage: `url(${images.hero.file})` }}>
        <div className="wrap">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="lead">{t.heroText}</p>
          <div className="actions">
            <Link to="/atlas" className="btn gold">{t.explore}</Link>
            <Link to="/journey" className="btn light">{t.plan}</Link>
          </div>
        </div>
        {images.hero && (
          <a className="hero-credit" href={images.hero.sourceUrl} target="_blank" rel="noreferrer">
            {t.photo}: {images.hero.author} · {images.hero.license}
          </a>
        )}
      </section>

      <section className="wrap section split">
        <h2>{t.introTitle}</h2>
        <p className="lead">{t.introText}</p>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>{t.featured}</h2>
          <Link to="/atlas">{t.allPlaces} →</Link>
        </div>
        <div className="grid">
          {featured.map((id) => <PlaceCard key={id} place={placeById.get(id)!} />)}
        </div>
      </section>

      <section className="wrap section">
        <h2>{t.regionsTitle}</h2>
        <ul className="region-list">
          {regions.map((r) => (
            <li key={r}>
              <Link to={`/atlas?region=${r}`}>
                <span>{t.regions[r]}</span>
                <span>{places.filter((p) => p.region === r).length} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section split">
        <h2>{t.routeTitle}</h2>
        <div>
          <p className="lead">{t.routeText}</p>
          <Link to="/journey" className="btn navy">{t.plan}</Link>
        </div>
      </section>

      <Services />
    </>
  );
}
