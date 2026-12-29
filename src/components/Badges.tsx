import { useApp } from '../context/AppState';
import type { Place } from '../types';

export default function Badges({ place }: { place: Place }) {
  const { t } = useApp();
  return (
    <div className="badges">
      <span className={`badge ${place.unesco}`}>{t.unesco[place.unesco]}</span>
      {place.inDanger && <span className="badge danger">{t.inDanger}</span>}
    </div>
  );
}
