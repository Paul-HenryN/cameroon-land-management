'use client';

import dynamic from 'next/dynamic';

// Dynamically import MapView with no SSR to avoid Leaflet window issues
const MapView = dynamic(() => import('@/components/map/map-view'), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-full items-center justify-center bg-muted">
      <p className="text-muted-foreground">Chargement de la carte...</p>
    </div>
  ),
});

export default function Home() {
  return (
    <main className="h-screen w-full">
      <MapView />
    </main>
  );
}
