'use client';

import { Parcel } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/constants';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ParcelPublicInfo from './parcel-public-info';
import ParcelSensitiveInfo from './parcel-sensitive-info';

interface ParcelInfoModalProps {
  parcel: Parcel | null;
  onClose: () => void;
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

export default function ParcelInfoModal({ parcel, onClose }: ParcelInfoModalProps) {
  if (!parcel) return null;

  return (
    <Dialog open={!!parcel} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto z-[10000]">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between gap-4">
            <span className="text-xl">{parcel.titleNumber}</span>
            <Badge variant={getStatusBadgeVariant(parcel.status)}>
              {STATUS_LABELS[parcel.status]}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <Separator />

        {/* Two-column layout on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          {/* Public Info */}
          <div>
            <ParcelPublicInfo parcel={parcel} />
          </div>

          {/* Separator for mobile */}
          <div className="md:hidden">
            <Separator />
          </div>

          {/* Sensitive Info */}
          <div>
            <ParcelSensitiveInfo parcel={parcel} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
