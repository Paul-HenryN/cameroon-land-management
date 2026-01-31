'use client';

import { useState } from 'react';
import { Parcel, ParcelStatus } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Pencil, Check, X } from 'lucide-react';
import ParcelHistory from './parcel-history';

interface ParcelSensitiveInfoProps {
  parcel: Parcel;
  isAdminMode: boolean;
  onUpdateStatus?: (parcelId: string, newStatus: ParcelStatus) => void;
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

export default function ParcelSensitiveInfo({ parcel, isAdminMode, onUpdateStatus }: ParcelSensitiveInfoProps) {
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [editedStatus, setEditedStatus] = useState<ParcelStatus>(parcel.status);

  const handleSaveStatus = () => {
    if (onUpdateStatus && editedStatus !== parcel.status) {
      onUpdateStatus(parcel.id, editedStatus);
    }
    setIsEditingStatus(false);
  };

  const handleCancelEdit = () => {
    setEditedStatus(parcel.status);
    setIsEditingStatus(false);
  };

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
            {isEditingStatus && isAdminMode ? (
              <div className="mt-2 flex items-center gap-2">
                <Select value={editedStatus} onValueChange={(value) => setEditedStatus(value as ParcelStatus)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="disponible">{STATUS_LABELS.disponible}</SelectItem>
                    <SelectItem value="hypotheque">{STATUS_LABELS.hypotheque}</SelectItem>
                    <SelectItem value="litigieux">{STATUS_LABELS.litigieux}</SelectItem>
                  </SelectContent>
                </Select>
                <Button size="icon-sm" onClick={handleSaveStatus} variant="default">
                  <Check className="w-3 h-3" />
                </Button>
                <Button size="icon-sm" onClick={handleCancelEdit} variant="outline">
                  <X className="w-3 h-3" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 mt-1">
                <Badge 
                  variant={getStatusBadgeVariant(parcel.status)} 
                  className="ml-0"
                >
                  {STATUS_LABELS[parcel.status]}
                </Badge>
                {isAdminMode && (
                  <Button 
                    size="icon-xs" 
                    variant="ghost"
                    onClick={() => setIsEditingStatus(true)}
                    className="h-6 w-6"
                  >
                    <Pencil className="w-3 h-3" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* History */}
      <div className="pt-2">
        <ParcelHistory history={parcel.history} />
      </div>

      {/* Warning banner - only show in public mode */}
      {!isAdminMode && (
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
          <p className="text-xs text-amber-800 flex items-center gap-2">
            <span className="text-base">⚠️</span>
            <span>Données fictives à titre démonstratif</span>
          </p>
        </div>
      )}
    </div>
  );
}
