import { useCallback, useState } from 'react';
import CampusBanner from '../../components/CampusBanner';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';
import { mockPlaces, type Place } from '../../lib/mockPlaces';
import maggi from '../../../../../assets/sprites/maggi-bowl.png';

export default function EatsPage() {
  const [selected, setSelected] = useState<Place | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section>
      <CampusBanner icon={maggi} title="Campus & Jhalwa Eats">
        Grab a quick samosa between lectures or meet friends for chai after class.
      </CampusBanner>
      <div className="grid gap-5 sm:grid-cols-2">
        {mockPlaces.map((place) => (
          <PlaceCard key={place.slug} place={place} onSelect={setSelected} />
        ))}
      </div>
      <PlaceDetailSheet place={selected} onClose={close} />
    </section>
  );
}
