import { useEffect } from 'react';
import type { Place } from '../../lib/mockPlaces';
import { DAY_LABELS, isOpenNow, priceRange } from '../../lib/mockPlaces';
import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';
import samosa from '../../../../../assets/sprites/jhalwa-samosa.png';
import maggi from '../../../../../assets/sprites/maggi-bowl.png';
import canteen from '../../../../../assets/sprites/night-canteen.png';

const CATEGORY_ICONS: Record<Place['category'], string> = {
  food: samosa,
  study: maggi,
  hangout: canteen,
  campus: canteen,
  essentials: samosa,
};

interface PlaceDetailSheetProps {
  place: Place | null;
  onClose: () => void;
}

export default function PlaceDetailSheet({ place, onClose }: PlaceDetailSheetProps) {
  useEffect(() => {
    if (!place) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [place, onClose]);

  if (!place) return null;
  const open = isOpenNow(place);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={place.name}>
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/50"
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto border-l-4 border-pixel bg-surface p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img className="sprite w-14" src={CATEGORY_ICONS[place.category]} alt="" />
            <div>
              <h2 className="text-sm">{place.name}</h2>
              <p className="mt-1 text-xs text-muted">
                {place.zone} · {priceRange(place)}
              </p>
            </div>
          </div>
          <RetroButton variant="error" onClick={onClose} aria-label="Close">
            ✕
          </RetroButton>
        </div>

        <p className="text-sm text-muted">{place.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`badge ${open ? 'text-open-green' : 'text-closed-red'}`}>
            {open ? 'Open now' : 'Closed now'}
          </span>
          {place.isLateNight && <span className="badge text-gold-xp">Late night</span>}
          <span className="badge">{place.category}</span>
        </div>

        <section className="mt-5">
          <h3 className="text-xs uppercase tracking-wide text-muted">Location</h3>
          <p className="mt-1 text-sm">{place.address}</p>
          <p className="mt-0.5 text-xs text-muted">
            {place.latitude.toFixed(4)}, {place.longitude.toFixed(4)}
          </p>
        </section>

        <section className="mt-5">
          <h3 className="text-xs uppercase tracking-wide text-muted">Hours</h3>
          <ul className="mt-1 space-y-1 text-sm">
            {DAY_LABELS.map((label, day) => {
              const todays = place.hours.filter((h) => h.dayOfWeek === day);
              return (
                <li key={label} className="flex justify-between">
                  <span className="text-muted">{label}</span>
                  <span>
                    {todays.length === 0
                      ? 'Closed'
                      : todays
                          .map(
                            (h) =>
                              `${h.openTime} – ${h.closeTime}${h.crossesMidnight ? ' (+1)' : ''}`,
                          )
                          .join(', ')}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {place.items.length > 0 && (
          <section className="mt-5">
            <h3 className="text-xs uppercase tracking-wide text-muted">Menu</h3>
            <ul className="mt-1 divide-y divide-pixel">
              {place.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between py-2 text-sm">
                  <span>
                    {item.name}
                    {item.isPopular && <span className="ml-2 badge text-gold-xp">Popular</span>}
                  </span>
                  <span className="text-muted">Rs. {item.priceInr}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-5">
          <h3 className="text-xs uppercase tracking-wide text-muted">Campus Lore</h3>
          <RetroCard className="mt-2 border-dashed">
            <p className="text-sm text-muted">
              Know a story about this spot? Share it with the campus.
            </p>
            <div className="mt-3 flex gap-2">
              <RetroButton variant="primary" disabled>
                Add Lore
              </RetroButton>
              <RetroButton disabled>Add Photo</RetroButton>
            </div>
          </RetroCard>
        </section>

        <div className="mt-auto flex gap-3 pt-6">
          <RetroButton variant="primary" className="flex-1" disabled>
            Show on Map
          </RetroButton>
          <RetroButton variant="success" className="flex-1" disabled>
            Visit in Game
          </RetroButton>
        </div>
      </aside>
    </div>
  );
}
