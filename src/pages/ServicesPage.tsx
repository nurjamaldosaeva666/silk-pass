import Services from '../components/Services';
import { useApp } from '../context/AppState';
import { faq, roadmap } from '../data/services';

export default function ServicesPage() {
  const { t, locale } = useApp();
  return (
    <>
      <Services />
      <section className="wrap section split">
        <h2>{t.roadmapTitle}</h2>
        <dl className="roadmap">
          {roadmap.map((r) => (
            <div key={r.when.en}>
              <dt>{r.when[locale]}</dt>
              <dd>{r.text[locale]}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap section split">
        <h2>{t.partnersTitle}</h2>
        <p className="lead">{t.partnersText}</p>
      </section>
      <section className="wrap section split">
        <h2>{t.faqTitle}</h2>
        <div>
          {faq.map((f) => (
            <details key={f.q.en}>
              <summary>{f.q[locale]}</summary>
              <p>{f.a[locale]}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
