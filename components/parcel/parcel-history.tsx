import { ParcelHistoryEvent } from '@/lib/types';

interface ParcelHistoryProps {
  history: ParcelHistoryEvent[];
}

/**
 * Format ISO date string to French locale
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function ParcelHistory({ history }: ParcelHistoryProps) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-sm uppercase text-muted-foreground">
        Historique
      </h3>
      <div className="space-y-2">
        {history.map((event, index) => (
          <div key={index} className="flex gap-2 text-sm">
            <span className="text-muted-foreground">•</span>
            <div>
              <span className="text-muted-foreground">
                {formatDate(event.date)}
              </span>
              <span className="mx-1">—</span>
              <span>{event.event}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
