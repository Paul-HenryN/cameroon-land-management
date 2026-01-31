/**
 * Constants and configuration for Cameroon Land Management MVP
 */

import { ParcelStatus, ParcelZone, Zone } from './types';

// ============================================================================
// MAP CONFIGURATION
// ============================================================================

/**
 * Cameroon center coordinates for initial map view
 */
export const CAMEROON_CENTER = {
  lat: 7.3697,
  lng: 12.3547,
};

/**
 * Default map zoom levels
 */
export const MAP_ZOOM = {
  country: 6,      // Shows entire Cameroon
  city: 12,        // City-level view
  neighborhood: 15, // Neighborhood-level view
  min: 6,
  max: 18,
};

/**
 * OpenStreetMap tile layer configuration
 */
export const OSM_TILE_LAYER = {
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

// ============================================================================
// ZONE DEFINITIONS
// ============================================================================

/**
 * Pilot zones with their geographic centers
 */
export const ZONES: Record<ParcelZone, Zone> = {
  yaounde: {
    id: 'yaounde',
    name: 'Yaoundé',
    center: { lat: 3.8480, lng: 11.5021 },
  },
  douala: {
    id: 'douala',
    name: 'Douala',
    center: { lat: 4.0511, lng: 9.7679 },
  },
  kribi: {
    id: 'kribi',
    name: 'Kribi',
    center: { lat: 2.9333, lng: 9.9167 },
  },
};

/**
 * Zone labels including "all zones" option
 */
export const ZONE_LABELS: Record<ParcelZone | 'all', string> = {
  all: 'Toutes les zones',
  yaounde: 'Yaoundé',
  douala: 'Douala',
  kribi: 'Kribi',
};

// ============================================================================
// PARCEL STATUS CONFIGURATION
// ============================================================================

/**
 * Status labels in French
 */
export const STATUS_LABELS: Record<ParcelStatus, string> = {
  disponible: 'Disponible',
  hypotheque: 'Hypothéqué',
  litigieux: 'Litigieux',
};

/**
 * Status colors for map display (Tailwind color values)
 */
export const STATUS_COLORS: Record<ParcelStatus, string> = {
  disponible: '#22c55e',  // green-500
  hypotheque: '#f97316',  // orange-500
  litigieux: '#ef4444',   // red-500
};

/**
 * Status badge variants for UI components
 */
export const STATUS_BADGE_VARIANTS: Record<ParcelStatus, 'default' | 'secondary' | 'destructive'> = {
  disponible: 'default',
  hypotheque: 'secondary',
  litigieux: 'destructive',
};

// ============================================================================
// UI LABELS (FRENCH)
// ============================================================================

/**
 * Application-wide French labels
 */
export const UI_LABELS = {
  // Header
  appTitle: 'Système de Gestion Foncière - Cameroun',
  appSubtitle: 'Plateforme de consultation du cadastre',
  
  // Search & Filter
  searchPlaceholder: 'Rechercher un titre foncier...',
  zoneFilter: 'Filtrer par zone',
  statusFilter: 'Filtrer par statut',
  
  // View modes
  modePublic: 'Mode Public',
  modeAdmin: 'Mode Administration',
  switchToAdmin: 'Passer en mode administration',
  switchToPublic: 'Passer en mode public',
  
  // Map
  mapLoading: 'Chargement de la carte...',
  mapError: 'Erreur lors du chargement de la carte',
  legendTitle: 'Légende',
  
  // Parcel info
  parcelInfo: 'Informations sur la parcelle',
  publicInfo: 'Informations publiques',
  sensitiveInfo: 'Informations sensibles',
  parcelId: 'Numéro de parcelle',
  titleNumber: 'Numéro de titre foncier',
  neighborhood: 'Quartier',
  area: 'Superficie',
  areaUnit: 'm²',
  status: 'Statut',
  owner: 'Propriétaire',
  history: 'Historique',
  location: 'Localisation',
  
  // Actions
  close: 'Fermer',
  save: 'Enregistrer',
  cancel: 'Annuler',
  edit: 'Modifier',
  delete: 'Supprimer',
  add: 'Ajouter',
  previous: 'Précédent',
  next: 'Suivant',
  
  // Admin
  adminDashboard: 'Tableau de bord',
  addParcel: 'Ajouter une parcelle',
  editParcel: 'Modifier la parcelle',
  parcelList: 'Liste des parcelles',
  
  // Messages
  noResults: 'Aucun résultat trouvé',
  dataFictional: 'Données fictives à titre démonstratif',
};

// ============================================================================
// SAMPLE DATA HELPERS
// ============================================================================

/**
 * Neighborhoods by zone for demo data generation
 */
export const NEIGHBORHOODS: Record<ParcelZone, string[]> = {
  yaounde: ['Bastos', 'Mfandena', 'Essos', 'Ngoa-Ekelle', 'Odza', 'Mvan'],
  douala: ['Bonapriso', 'Akwa', 'Bonanjo', 'Makepe', 'Bépanda', 'Deido'],
  kribi: ['Centre-ville', 'Grand Batanga', 'Eboundja', 'Londji'],
};

/**
 * Fictional Cameroonian names for demo data
 */
export const SAMPLE_OWNERS = [
  'Jean Kamga',
  'Marie Ngo Biyong',
  'Paul Fouda',
  'Élise Mballa',
  'André Tchoumba',
  'Sophie Eyoum',
  'Michel Nkolo',
  'Catherine Ebelle',
  'SARL Immobilière du Centre',
  'SA Foncier Littoral',
  'Société Kribi Development',
  'Entreprise Bâti Cameroun',
];

/**
 * Sample history events for demo data
 */
export const SAMPLE_EVENTS = [
  'Acquisition initiale',
  'Immatriculation',
  'Transfert de propriété',
  'Morcellement',
  'Hypothèque établie',
  'Levée d\'hypothèque',
  'Litige déclaré',
  'Résolution de litige',
];

// ============================================================================
// CAMEROON FLAG COLORS (for theme accents)
// ============================================================================

/**
 * Official Cameroon flag colors
 */
export const CAMEROON_COLORS = {
  green: '#007a3d',
  red: '#ce1126',
  yellow: '#fcd116',
};
