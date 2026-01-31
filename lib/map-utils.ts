/**
 * Map utility functions for coordinate transformations and styling
 */

import { Coordinate, ParcelStatus } from './types';
import { STATUS_COLORS } from './constants';
import type { LatLngExpression } from 'leaflet';

/**
 * Convert our Coordinate objects to Leaflet's [lat, lng] tuple format
 */
export function coordinatesToLatLng(coordinates: Coordinate[]): LatLngExpression[] {
  return coordinates.map(coord => [coord.lat, coord.lng]);
}

/**
 * Get color for a parcel status
 */
export function getStatusColor(status: ParcelStatus): string {
  return STATUS_COLORS[status];
}

/**
 * Format area with thousand separators
 */
export function formatArea(area: number): string {
  return area.toLocaleString('fr-FR');
}

/**
 * Calculate the center point of a polygon
 */
export function getPolygonCenter(coordinates: Coordinate[]): Coordinate {
  if (coordinates.length === 0) {
    return { lat: 0, lng: 0 };
  }
  
  const sum = coordinates.reduce(
    (acc, coord) => ({
      lat: acc.lat + coord.lat,
      lng: acc.lng + coord.lng,
    }),
    { lat: 0, lng: 0 }
  );
  
  return {
    lat: sum.lat / coordinates.length,
    lng: sum.lng / coordinates.length,
  };
}
