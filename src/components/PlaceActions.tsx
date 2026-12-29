import { useApp } from '../context/AppState';

export default function PlaceActions({ id }: { id: string }) {
  const { t, saved, toggleSaved, route, addToRoute } = useApp();
  const isSaved = saved.includes(id);
  const inRoute = route.some((day) => day.includes(id));
  return (
    <div className="actions">
      <button className="btn ghost" aria-pressed={isSaved} onClick={() => toggleSaved(id)}>
        {isSaved ? `♥ ${t.saved}` : `♡ ${t.save}`}
      </button>
      <button className="btn ghost" disabled={inRoute} onClick={() => addToRoute(id)}>
        {inRoute ? `✓ ${t.inRoute}` : `+ ${t.addToRoute}`}
      </button>
    </div>
  );
}
