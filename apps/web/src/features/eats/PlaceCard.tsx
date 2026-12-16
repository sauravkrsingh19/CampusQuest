import type { Place } from '../../lib/mockPlaces';
import { isOpenNow, priceRange } from '../../lib/mockPlaces';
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

const CATEGORY_LABELS: Record<Place['category'], string> = {
  food: 'Food',
  study: 'Study',
  hangout: 'Hangout',
  campus: 'Campus',
  essentials: 'Essentials',
};

interface PlaceCardProps {
  place: Place;
  onSelect: (place: Place) => void;
}

export default function PlaceCard({ place, onSelect }: PlaceCardProps) {
  const open = isOpenNow(place);

  return (
    <RetroCard
      as="article"
      className="cursor-pointer transition-transform hover:-translate-y-0.5"
    >
      <button
        type="button"
        onClick={() => onSelect(place)}
        className="flex w-full flex-col gap-3 text-left"
        aria-label={`View details for ${place.name}`}
      >
        <div className="flex items-start justify-between gap-3">
          <img className="sprite w-12 shrink-0" src={CATEGORY_ICONS[place.category]} alt="" />
          <div className="flex flex-col items-end gap-1">
            <span className="badge text-open-green">{CATEGORY_LABELS[place.category]}</span>
            <span className={`badge ${open ? 'text-open-green' : 'text-closed-red'}`}>
              {open ? 'Open' : 'Closed'}
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-sm">{place.name}</h3>
          <p className="mt-1 line-clamp-2 text-muted">{place.description}</p>
        </div>
        <div className="flex items-center justify-between text-xs text-muted">
          <span>{place.zone}</span>
          <span>{priceRange(place)}</span>
        </div>
      </button>
    </RetroCard>
  );
}
