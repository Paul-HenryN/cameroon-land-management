'use client';

import { Parcel } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/constants';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ParcelPublicInfo from './parcel-public-info';
import ParcelSensitiveInfo from './parcel-sensitive-info';

interface ParcelInfoDrawerProps {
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

export default function ParcelInfoDrawer({ parcel, onClose }: ParcelInfoDrawerProps) {
  if (!parcel) return null;

  return (
    <Sheet open={!!parcel} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between gap-4">
            <span className="text-xl">{parcel.titleNumber}</span>
            <Badge variant={getStatusBadgeVariant(parcel.status)}>
              {STATUS_LABELS[parcel.status]}
            </Badge>
          </SheetTitle>
        </SheetHeader>

        <div className="space-y-6 py-4 px-6">
          {/* Public Info */}
          <div>
            <ParcelPublicInfo parcel={parcel} />
          </div>

          {/* Separator */}
          <Separator />

          {/* Sensitive Info */}
          <div>
            <ParcelSensitiveInfo parcel={parcel} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
