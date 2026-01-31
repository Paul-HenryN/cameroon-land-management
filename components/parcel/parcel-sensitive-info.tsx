import { Parcel } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import ParcelHistory from './parcel-history';

interface ParcelSensitiveInfoProps {
  parcel: Parcel;
}

/**
 * Get badge variant based on parcel status
 */
function getStatusBadgeVariant(
  status: Parcel['status']
): 'default' | 'secondary' | 'destructive' {
  switch (status) {
    case 'disponible':
      return 'default';
    case 'hypotheque':
      return 'secondary';
    case 'litigieux':
      return 'destructive';
  }
}

export default function ParcelSensitiveInfo({ parcel }: ParcelSensitiveInfoProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-sm uppercase text-muted-foreground mb-3">
          Informations Sensibles
        </h3>
        <div className="space-y-3 text-sm">
          <div>
            <span className="text-muted-foreground">Propriétaire :</span>
            <span className="ml-2 font-medium">{parcel.owner}</span>
          </div>
          
          <div>
            <span className="text-muted-foreground">Statut du titre :</span>
            <Badge 
              variant={getStatusBadgeVariant(parcel.status)} 
              className="ml-2"
            >
              {STATUS_LABELS[parcel.status]}
            </Badge>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="pt-2">
        <ParcelHistory history={parcel.history} />
      </div>

      {/* Warning banner */}
      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
        <p className="text-xs text-amber-800 flex items-center gap-2">
          <span className="text-base">⚠️</span>
          <span>Données fictives à titre démonstratif</span>
        </p>
      </div>
    </div>
  );
}
