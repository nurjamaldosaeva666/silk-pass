import { useApp } from '../context/AppState';
import { services } from '../data/services';

export default function Services() {
  const { t, locale } = useApp();
  return (
    <section className="band">
      <div className="wrap section">
        <h2>{t.servicesTitle}</h2>
        <p>{t.servicesNote}</p>
        <div className="service-grid">
          {services.map((s) => (
            <article key={s.name.en} className="service">
              <span className="badge status">{t.status[s.status]}</span>
              <h3>{s.name[locale]}</h3>
              <p>{s.text[locale]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
