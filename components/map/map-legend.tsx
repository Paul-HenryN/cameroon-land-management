'use client';

import { UI_LABELS, STATUS_LABELS, STATUS_COLORS } from '@/lib/constants';
import { ParcelStatus } from '@/lib/types';

export function MapLegend() {
  const statuses: ParcelStatus[] = ['disponible', 'hypotheque', 'litigieux'];

  return (
    <div className="absolute bottom-6 right-6 bg-white rounded-lg shadow-lg p-4 z-[1000] border border-gray-200">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">
        {UI_LABELS.legendTitle}
      </h3>
      <div className="space-y-2">
        {statuses.map((status) => (
          <div key={status} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: STATUS_COLORS[status] }}
            />
            <span className="text-sm text-gray-700">
              {STATUS_LABELS[status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
