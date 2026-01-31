'use client';

import { useState } from 'react';
import { Parcel, ParcelStatus } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/constants';
import { Pencil } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import ParcelPublicInfo from './parcel-public-info';
import ParcelSensitiveInfo from './parcel-sensitive-info';
import EditParcelDialog from '../admin/edit-parcel-dialog';

interface ParcelInfoDrawerProps {
  parcel: Parcel | null;
  onClose: () => void;
  isAdminMode: boolean;
  onUpdateStatus?: (parcelId: string, newStatus: ParcelStatus) => void;
  onUpdateParcel?: (parcelId: string, updates: Partial<Parcel>) => void;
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

export default function ParcelInfoDrawer({ parcel, onClose, isAdminMode, onUpdateStatus, onUpdateParcel }: ParcelInfoDrawerProps) {
  const [showEditDialog, setShowEditDialog] = useState(false);
  
  if (!parcel) return null;

  return (
    <>
      <Sheet open={!!parcel} onOpenChange={(open) => !open && onClose()}>
        <SheetContent side="right" className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="flex items-center justify-between gap-4">
              <span className="text-xl">{parcel.titleNumber}</span>
              <div className="flex items-center gap-2">
                {isAdminMode && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowEditDialog(true)}
                    className="gap-2"
                  >
                    <Pencil className="w-4 h-4" />
                    Modifier
                  </Button>
                )}
                <Badge variant={getStatusBadgeVariant(parcel.status)}>
                  {STATUS_LABELS[parcel.status]}
                </Badge>
              </div>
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
              <ParcelSensitiveInfo 
                parcel={parcel} 
                isAdminMode={isAdminMode}
                onUpdateStatus={onUpdateStatus}
              />
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Edit Dialog */}
      {isAdminMode && onUpdateParcel && (
        <EditParcelDialog
          open={showEditDialog}
          onClose={() => setShowEditDialog(false)}
          parcel={parcel}
          onUpdateParcel={onUpdateParcel}
        />
      )}
    </>
  );
}
