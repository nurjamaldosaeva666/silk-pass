import { Link } from 'react-router-dom';
import { useApp } from '../context/AppState';

export default function NotFound() {
  const { t } = useApp();
  return (
    <div className="wrap section">
      <h1>{t.notFound}</h1>
      <Link to="/atlas">{t.explore} →</Link>
    </div>
  );
}
