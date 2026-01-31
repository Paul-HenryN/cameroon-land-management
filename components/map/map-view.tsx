'use client';

import { useState, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import ParcelLayer from './parcel-layer';
import { MapLegend } from './map-legend';
import ParcelInfoDrawer from '../parcel/parcel-info-drawer';
import { Header } from '../layout/header';
import { Parcel, ParcelZone } from '@/lib/types';
import { ZONES, MAP_ZOOM } from '@/lib/constants';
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

  const parcels = parcelsData as Parcel[];

  // Log when selected parcel changes
  useEffect(() => {
    console.log('Selected parcel changed:', selectedParcel);
  }, [selectedParcel]);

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

  // Handle search
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    
    // If search query matches a parcel, zoom to it
    if (query.trim()) {
      const matchingParcel = parcels.find((p) =>
        p.titleNumber.toLowerCase().includes(query.toLowerCase())
      );
      
      if (matchingParcel) {
        // Calculate center of parcel
        const lats = matchingParcel.coordinates.map((c) => c.lat);
        const lngs = matchingParcel.coordinates.map((c) => c.lng);
        const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
        const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
        
        setMapCenter([centerLat, centerLng]);
        setMapZoom(MAP_ZOOM.neighborhood);
        setSelectedParcel(matchingParcel);
      }
    }
  };

  // Filter parcels based on zone and search
  const filteredParcels = parcels.filter((parcel) => {
    // Zone filter
    if (selectedZone !== 'all' && parcel.zone !== selectedZone) {
      return false;
    }
    
    // Search filter
    if (searchQuery.trim()) {
      return parcel.titleNumber.toLowerCase().includes(searchQuery.toLowerCase());
    }
    
    return true;
  });

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <Header
        selectedZone={selectedZone}
        onZoneChange={handleZoneChange}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        isAdminMode={isAdminMode}
        onModeToggle={() => setIsAdminMode(!isAdminMode)}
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
            highlightedParcelId={searchQuery.trim() ? selectedParcel?.id : undefined}
          />
        </MapContainer>

        {/* Map Legend */}
        <MapLegend />

        {/* Parcel Info Drawer */}
        <ParcelInfoDrawer 
          parcel={selectedParcel} 
          onClose={() => setSelectedParcel(null)} 
        />
      </div>
    </div>
  );
}
