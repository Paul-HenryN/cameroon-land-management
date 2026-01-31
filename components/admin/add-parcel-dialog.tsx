'use client';

import { useState } from 'react';
import { Parcel, ParcelZone, ParcelStatus } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UI_LABELS, STATUS_LABELS, ZONE_LABELS, NEIGHBORHOODS } from '@/lib/constants';

interface AddParcelDialogProps {
  open: boolean;
  onClose: () => void;
  onAddParcel: (parcel: Omit<Parcel, 'id' | 'titleNumber' | 'coordinates' | 'history'>) => void;
}

export default function AddParcelDialog({
  open,
  onClose,
  onAddParcel,
}: AddParcelDialogProps) {
  const [zone, setZone] = useState<ParcelZone>('yaounde');
  const [neighborhood, setNeighborhood] = useState('');
  const [area, setArea] = useState('');
  const [status, setStatus] = useState<ParcelStatus>('disponible');
  const [owner, setOwner] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableNeighborhoods = NEIGHBORHOODS[zone];

  const handleZoneChange = (newZone: ParcelZone) => {
    setZone(newZone);
    // Reset neighborhood when zone changes
    setNeighborhood('');
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!neighborhood) {
      newErrors.neighborhood = 'Le quartier est requis';
    }

    if (!area || parseFloat(area) <= 0) {
      newErrors.area = 'La superficie doit être supérieure à 0';
    }

    if (!owner.trim()) {
      newErrors.owner = 'Le propriétaire est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const newParcel: Omit<Parcel, 'id' | 'titleNumber' | 'coordinates' | 'history'> = {
      zone,
      neighborhood,
      area: parseFloat(area),
      status,
      owner: owner.trim(),
    };

    onAddParcel(newParcel);
    handleClose();
  };

  const handleClose = () => {
    // Reset form
    setZone('yaounde');
    setNeighborhood('');
    setArea('');
    setStatus('disponible');
    setOwner('');
    setErrors({});
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Ajouter une Parcelle</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Zone Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Zone *</label>
            <Select value={zone} onValueChange={(value) => handleZoneChange(value as ParcelZone)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yaounde">{ZONE_LABELS.yaounde}</SelectItem>
                <SelectItem value="douala">{ZONE_LABELS.douala}</SelectItem>
                <SelectItem value="kribi">{ZONE_LABELS.kribi}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Neighborhood Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Quartier *</label>
            <Select value={neighborhood} onValueChange={setNeighborhood}>
              <SelectTrigger className={errors.neighborhood ? 'border-red-500' : ''}>
                <SelectValue placeholder="Sélectionner un quartier" />
              </SelectTrigger>
              <SelectContent>
                {availableNeighborhoods.map((n) => (
                  <SelectItem key={n} value={n}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.neighborhood && (
              <p className="text-xs text-red-500">{errors.neighborhood}</p>
            )}
          </div>

          {/* Area Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Superficie (m²) *</label>
            <Input
              type="number"
              placeholder="ex: 1500"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              min="1"
              className={errors.area ? 'border-red-500' : ''}
            />
            {errors.area && <p className="text-xs text-red-500">{errors.area}</p>}
          </div>

          {/* Status Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Statut *</label>
            <Select value={status} onValueChange={(value) => setStatus(value as ParcelStatus)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="disponible">{STATUS_LABELS.disponible}</SelectItem>
                <SelectItem value="hypotheque">{STATUS_LABELS.hypotheque}</SelectItem>
                <SelectItem value="litigieux">{STATUS_LABELS.litigieux}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Owner Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Propriétaire *</label>
            <Input
              type="text"
              placeholder="ex: Jean Kamga"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className={errors.owner ? 'border-red-500' : ''}
            />
            {errors.owner && <p className="text-xs text-red-500">{errors.owner}</p>}
          </div>

          {/* Info Note */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-xs text-blue-800">
              ℹ️ Le numéro de titre foncier et les coordonnées seront générés automatiquement
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            {UI_LABELS.cancel}
          </Button>
          <Button onClick={handleSubmit}>{UI_LABELS.add}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
