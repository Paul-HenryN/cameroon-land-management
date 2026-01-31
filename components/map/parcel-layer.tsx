'use client';

import { Polygon, CircleMarker, Tooltip, useMapEvents } from 'react-leaflet';
import { useState } from 'react';
import { Parcel } from '@/lib/types';
import { STATUS_COLORS } from '@/lib/constants';
import { coordinatesToLatLng, getPolygonCenter } from '@/lib/map-utils';

const ZOOM_THRESHOLD = 14; // Switch from circles to polygons at zoom 14 (street level)

interface ParcelLayerProps {
  parcels: Parcel[];
  onParcelClick: (parcel: Parcel) => void;
  highlightedParcelId?: string;
  searchHighlightedIds?: string[];
}

export default function ParcelLayer({ 
  parcels, 
  onParcelClick,
  highlightedParcelId,
  searchHighlightedIds = []
}: ParcelLayerProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(6);

  // Track zoom level changes
  useMapEvents({
    zoomend: (e) => {
      setZoom(e.target.getZoom());
    },
  });

  return (
    <>
      {parcels.map((parcel) => {
        const isHovered = hoveredId === parcel.id;
        const isHighlighted = highlightedParcelId === parcel.id;
        const isSearchMatch = searchHighlightedIds.includes(parcel.id);
        const isDimmed = searchHighlightedIds.length > 0 && !isSearchMatch && !isHighlighted;
        
        const eventHandlers = {
          mouseover: () => setHoveredId(parcel.id),
          mouseout: () => setHoveredId(null),
          click: () => {
            console.log('Parcel clicked:', parcel.id, parcel.titleNumber);
            onParcelClick(parcel);
          },
        };

        // Low zoom: show circle markers for visibility
        if (zoom < ZOOM_THRESHOLD) {
          const center = getPolygonCenter(parcel.coordinates);
          
          return (
            <CircleMarker
              key={parcel.id}
              center={[center.lat, center.lng]}
              radius={isHighlighted ? 12 : isSearchMatch ? 10 : isHovered ? 10 : 8}
              pathOptions={{
                fillColor: STATUS_COLORS[parcel.status],
                fillOpacity: isDimmed ? 0.3 : isHighlighted ? 1 : isSearchMatch ? 0.95 : isHovered ? 0.9 : 0.8,
                color: isHighlighted ? '#1e40af' : isSearchMatch ? '#f59e0b' : '#ffffff',
                weight: isHighlighted ? 4 : isSearchMatch ? 3 : isHovered ? 3 : 2,
                opacity: isDimmed ? 0.3 : 1,
              }}
              eventHandlers={eventHandlers}
            >
              <Tooltip>
                <div className="text-sm">
                  <div className="font-semibold">{parcel.titleNumber}</div>
                  <div className="text-muted-foreground">{parcel.neighborhood}</div>
                </div>
              </Tooltip>
            </CircleMarker>
          );
        }
        
        // High zoom: show actual polygon shapes
        const positions = coordinatesToLatLng(parcel.coordinates);
        return (
          <Polygon
            key={parcel.id}
            positions={positions}
            pathOptions={{
              fillColor: STATUS_COLORS[parcel.status],
              fillOpacity: isDimmed ? 0.2 : isHighlighted ? 0.8 : isSearchMatch ? 0.75 : isHovered ? 0.7 : 0.5,
              color: isHighlighted ? '#1e40af' : isSearchMatch ? '#f59e0b' : STATUS_COLORS[parcel.status],
              weight: isHighlighted ? 4 : isSearchMatch ? 3 : isHovered ? 3 : 2,
              opacity: isDimmed ? 0.3 : 1,
            }}
            eventHandlers={eventHandlers}
          >
            <Tooltip>
              <div className="text-sm">
                <div className="font-semibold">{parcel.titleNumber}</div>
                <div className="text-muted-foreground">{parcel.neighborhood}</div>
              </div>
            </Tooltip>
          </Polygon>
        );
      })}
    </>
  );
}
