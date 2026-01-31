import { Parcel } from '@/lib/types';
import { ZONE_LABELS } from '@/lib/constants';
import { formatArea, getPolygonCenter } from '@/lib/map-utils';

interface ParcelPublicInfoProps {
  parcel: Parcel;
}

export default function ParcelPublicInfo({ parcel }: ParcelPublicInfoProps) {
  const center = getPolygonCenter(parcel.coordinates);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-sm uppercase text-muted-foreground mb-3">
          Informations Publiques
        </h3>
        <div className="space-y-2 text-sm">
          <div>
            <span className="text-muted-foreground">Numéro de parcelle :</span>
            <span className="ml-2 font-medium">{parcel.id}</span>
          </div>
          
          <div>
            <span className="text-muted-foreground">Titre foncier :</span>
            <span className="ml-2 font-medium">{parcel.titleNumber}</span>
          </div>
          
          <div>
            <span className="text-muted-foreground">Quartier :</span>
            <span className="ml-2 font-medium">{parcel.neighborhood}</span>
          </div>
          
          <div>
            <span className="text-muted-foreground">Zone :</span>
            <span className="ml-2 font-medium">{ZONE_LABELS[parcel.zone]}</span>
          </div>
          
          <div>
            <span className="text-muted-foreground">Superficie :</span>
            <span className="ml-2 font-medium">
              {formatArea(parcel.area)} m²
            </span>
          </div>
          
          <div>
            <span className="text-muted-foreground">Coordonnées :</span>
            <span className="ml-2 font-medium">
              {center.lat.toFixed(4)}°N, {center.lng.toFixed(4)}°E
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
