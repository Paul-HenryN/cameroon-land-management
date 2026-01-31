import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Coordinate, ParcelZone } from "./types"
import { ZONES } from "./constants"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Generate a small square polygon around a center point
 * @param center - The center coordinate
 * @param sizeInMeters - Approximate side length in meters (default: 50m)
 * @returns Array of coordinates forming a closed polygon
 */
export function generateSquarePolygon(
  center: Coordinate,
  sizeInMeters: number = 50
): Coordinate[] {
  // Approximate conversion: 1 degree latitude ≈ 111,000 meters
  // 1 degree longitude varies by latitude, but we'll use a simplified approximation
  const latOffset = (sizeInMeters / 2) / 111000;
  const lngOffset = (sizeInMeters / 2) / (111000 * Math.cos(center.lat * Math.PI / 180));

  return [
    { lat: center.lat - latOffset, lng: center.lng - lngOffset }, // Bottom-left
    { lat: center.lat - latOffset, lng: center.lng + lngOffset }, // Bottom-right
    { lat: center.lat + latOffset, lng: center.lng + lngOffset }, // Top-right
    { lat: center.lat + latOffset, lng: center.lng - lngOffset }, // Top-left
    { lat: center.lat - latOffset, lng: center.lng - lngOffset }, // Close polygon
  ];
}

/**
 * Generate coordinates for a new parcel in a given zone
 * @param zone - The zone where the parcel will be located
 * @param areaInSquareMeters - Desired area in square meters
 * @returns Array of coordinates forming a closed polygon
 */
export function generateParcelCoordinates(
  zone: ParcelZone,
  areaInSquareMeters: number
): Coordinate[] {
  const zoneCenter = ZONES[zone].center;
  
  // Add a small random offset to avoid exact overlap
  const randomOffset = {
    lat: (Math.random() - 0.5) * 0.01, // ~500m offset
    lng: (Math.random() - 0.5) * 0.01,
  };
  
  const center: Coordinate = {
    lat: zoneCenter.lat + randomOffset.lat,
    lng: zoneCenter.lng + randomOffset.lng,
  };
  
  // Calculate approximate side length for a square with the given area
  const sideLength = Math.sqrt(areaInSquareMeters);
  
  return generateSquarePolygon(center, sideLength);
}

/**
 * Generate a unique title number for a new parcel
 * @param zone - The zone code
 * @param existingTitles - Array of existing title numbers to avoid duplicates
 * @returns A unique title number in format TF-[ZONE]-[YEAR]-[NUMBER]
 */
export function generateTitleNumber(
  zone: ParcelZone,
  existingTitles: string[]
): string {
  const year = new Date().getFullYear();
  const zoneCode = zone.toUpperCase().substring(0, 3); // YAO, DOU, KRI
  
  // Find the highest number for this zone and year
  const prefix = `TF-${zoneCode}-${year}-`;
  const existingNumbers = existingTitles
    .filter(title => title.startsWith(prefix))
    .map(title => {
      const match = title.match(/(\d+)$/);
      return match ? parseInt(match[1], 10) : 0;
    });
  
  const nextNumber = existingNumbers.length > 0 
    ? Math.max(...existingNumbers) + 1 
    : 1;
  
  return `${prefix}${String(nextNumber).padStart(3, '0')}`;
}
