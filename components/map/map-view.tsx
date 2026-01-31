'use client';

import { useState, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import ParcelLayer from './parcel-layer';
import { MapLegend } from './map-legend';
import ParcelInfoDrawer from '../parcel/parcel-info-drawer';
import AddParcelDialog from '../admin/add-parcel-dialog';
import { Header } from '../layout/header';
import { Parcel, ParcelZone, ParcelStatus } from '@/lib/types';
import { ZONES, MAP_ZOOM } from '@/lib/constants';
import { generateTitleNumber, generateParcelCoordinates } from '@/lib/utils';
import parcelsData from '@/data/parcels.json';

// Cameroon center coordinates
const CAMEROON_CENTER: [number, number] = [7.3697, 12.3547];
const DEFAULT_ZOOM = 6;

// Component to handle map view changes
function MapViewController({ 
  center, 
  zoom 
}: { 
  center: [number, number]; 
  zoom: number;
}) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  
  return null;
}

export default function MapView() {
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null);
  const [selectedZone, setSelectedZone] = useState<ParcelZone | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [mapCenter, setMapCenter] = useState<[number, number]>(CAMEROON_CENTER);
  const [mapZoom, setMapZoom] = useState(DEFAULT_ZOOM);
  const [parcels, setParcels] = useState<Parcel[]>(parcelsData as Parcel[]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

  // Log when selected parcel changes
  useEffect(() => {
    console.log('Selected parcel changed:', selectedParcel);
  }, [selectedParcel]);

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // Handle parcel status update
  const handleUpdateParcelStatus = (parcelId: string, newStatus: ParcelStatus) => {
    setParcels(prevParcels => 
      prevParcels.map(p => 
        p.id === parcelId ? { ...p, status: newStatus } : p
      )
    );
    
    // Update selected parcel if it's the one being updated
    if (selectedParcel?.id === parcelId) {
      setSelectedParcel({ ...selectedParcel, status: newStatus });
    }

    setSuccessMessage('Statut mis à jour avec succès');
  };

  // Handle full parcel update
  const handleUpdateParcel = (parcelId: string, updates: Partial<Parcel>) => {
    setParcels(prevParcels => 
      prevParcels.map(p => 
        p.id === parcelId ? { ...p, ...updates } : p
      )
    );
    
    // Update selected parcel if it's the one being updated
    if (selectedParcel?.id === parcelId) {
      setSelectedParcel({ ...selectedParcel, ...updates });
    }

    setSuccessMessage('Parcelle mise à jour avec succès');
  };

  // Handle adding new parcel
  const handleAddParcel = (data: Omit<Parcel, 'id' | 'titleNumber' | 'coordinates' | 'history'>) => {
    // Generate unique ID
    const newId = `TF${parcels.length + 1}`;
    
    // Generate title number
    const existingTitles = parcels.map(p => p.titleNumber);
    const titleNumber = generateTitleNumber(data.zone, existingTitles);
    
    // Generate coordinates
    const coordinates = generateParcelCoordinates(data.zone, data.area);
    
    // Create new parcel
    const newParcel: Parcel = {
      id: newId,
      titleNumber,
      zone: data.zone,
      neighborhood: data.neighborhood,
      area: data.area,
      status: data.status,
      coordinates,
      owner: data.owner,
      history: [
        {
          date: new Date().toISOString().split('T')[0],
          event: 'Acquisition initiale'
        }
      ]
    };
    
    // Add to parcels array
    setParcels(prevParcels => [...prevParcels, newParcel]);
    
    // Show success message
    setSuccessMessage(`Parcelle ${titleNumber} ajoutée avec succès`);
    
    // Close dialog
    setShowAddDialog(false);
    
    // Zoom to new parcel
    const lats = newParcel.coordinates.map(c => c.lat);
    const lngs = newParcel.coordinates.map(c => c.lng);
    const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
    const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
    setMapCenter([centerLat, centerLng]);
    setMapZoom(MAP_ZOOM.neighborhood);
    setSelectedParcel(newParcel);
  };

  // Handle zone change
  const handleZoneChange = (zone: ParcelZone | 'all') => {
    setSelectedZone(zone);
    
    // Update map center and zoom based on zone
    if (zone === 'all') {
      setMapCenter(CAMEROON_CENTER);
      setMapZoom(MAP_ZOOM.country);
    } else {
      const zoneInfo = ZONES[zone];
      setMapCenter([zoneInfo.center.lat, zoneInfo.center.lng]);
      setMapZoom(MAP_ZOOM.city);
    }
  };

  // Handle search input change (just updates the query, doesn't trigger search)
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    
    // Clear selection if query is cleared
    if (!query.trim()) {
      setSelectedParcel(null);
    }
  };

  // Handle search submit (Enter key or search button click)
  const handleSearchSubmit = () => {
    const query = searchQuery.trim();
    if (!query) return;

    // Find matching parcels
    const matchingParcels = parcels.filter((p) =>
      p.titleNumber.toLowerCase().includes(query.toLowerCase())
    );

    if (matchingParcels.length > 0) {
      // Zoom to and select the first matching parcel
      const firstMatch = matchingParcels[0];
      const lats = firstMatch.coordinates.map((c) => c.lat);
      const lngs = firstMatch.coordinates.map((c) => c.lng);
      const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
      const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
      
      setMapCenter([centerLat, centerLng]);
      setMapZoom(MAP_ZOOM.neighborhood);
      setSelectedParcel(firstMatch);

      // Show success message with results count
      if (matchingParcels.length === 1) {
        setSuccessMessage('1 parcelle trouvée');
      } else {
        setSuccessMessage(`${matchingParcels.length} parcelles trouvées`);
      }
    } else {
      // No matches found
      setSuccessMessage('Aucune parcelle trouvée');
    }
  };

  // Handle clearing search
  const handleClearSearch = () => {
    setSearchQuery('');
    setSelectedParcel(null);
  };

  // Filter parcels based on zone only (search doesn't filter, just highlights)
  const filteredParcels = parcels.filter((parcel) => {
    // Zone filter
    if (selectedZone !== 'all' && parcel.zone !== selectedZone) {
      return false;
    }
    
    return true;
  });

  // Get IDs of parcels matching search query for highlighting
  const searchHighlightedIds = searchQuery.trim() 
    ? filteredParcels
        .filter(p => p.titleNumber.toLowerCase().includes(searchQuery.toLowerCase()))
        .map(p => p.id)
    : [];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <Header
        selectedZone={selectedZone}
        onZoneChange={handleZoneChange}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onClearSearch={handleClearSearch}
        isAdminMode={isAdminMode}
        onModeToggle={() => setIsAdminMode(!isAdminMode)}
        onAddParcel={() => setShowAddDialog(true)}
      />

      {/* Map Container */}
      <div className="flex-1 relative">
        <MapContainer
          center={CAMEROON_CENTER}
          zoom={DEFAULT_ZOOM}
          scrollWheelZoom={true}
          className="h-full w-full"
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapViewController center={mapCenter} zoom={mapZoom} />
          <ParcelLayer 
            parcels={filteredParcels}
            onParcelClick={setSelectedParcel}
            highlightedParcelId={selectedParcel?.id}
            searchHighlightedIds={searchHighlightedIds}
          />
        </MapContainer>

        {/* Map Legend */}
        <MapLegend />

        {/* Success Notification */}
        {successMessage && (
          <div className="absolute top-4 right-4 z-[10002] bg-green-50 border border-green-200 rounded-lg shadow-lg p-4 animate-in fade-in slide-in-from-top-2">
            <p className="text-sm text-green-800 font-medium">{successMessage}</p>
          </div>
        )}

        {/* Parcel Info Drawer */}
        <ParcelInfoDrawer 
          parcel={selectedParcel} 
          onClose={() => setSelectedParcel(null)}
          isAdminMode={isAdminMode}
          onUpdateStatus={handleUpdateParcelStatus}
          onUpdateParcel={handleUpdateParcel}
        />
      </div>

      {/* Add Parcel Dialog */}
      <AddParcelDialog
        open={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onAddParcel={handleAddParcel}
      />
    </div>
  );
}
