/**
 * Minimal type definitions for Cameroon Land Management MVP
 */

// ============================================================================
// CORE TYPES
// ============================================================================

/**
 * Pilot zones for the MVP
 */
export type ParcelZone = 'yaounde' | 'douala' | 'kribi';

/**
 * Legal status of a land title
 */
export type ParcelStatus = 
  | 'disponible'    // Available
  | 'hypotheque'    // Mortgaged
  | 'litigieux';    // In dispute

/**
 * Geographic coordinate (latitude, longitude)
 */
export interface Coordinate {
  lat: number;
  lng: number;
}

/**
 * Historical event on a parcel
 */
export interface ParcelHistoryEvent {
  date: string;           // ISO date: "2020-07-10"
  event: string;          // e.g., "Acquisition initiale", "Immatriculation"
}

/**
 * Main Parcel entity
 */
export interface Parcel {
  // Identification
  id: string;                       // e.g., "TF001"
  titleNumber: string;              // e.g., "TF-YDE-2020-001"
  
  // Location
  zone: ParcelZone;
  neighborhood: string;             // e.g., "Bastos"
  
  // Physical
  area: number;                     // Square meters (m²)
  coordinates: Coordinate[];        // Polygon vertices (first = last for closed polygon)
  
  // Legal
  status: ParcelStatus;
  owner: string;                    // Owner name (fictional)
  
  // History
  history: ParcelHistoryEvent[];    // 2-4 events for demo
}

/**
 * Zone metadata for map display
 */
export interface Zone {
  id: ParcelZone;
  name: string;                     // e.g., "Yaoundé"
  center: Coordinate;               // Map center point
}
