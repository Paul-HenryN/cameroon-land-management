'use client';

import { Search, MapPin, Shield, Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { UI_LABELS, ZONE_LABELS, CAMEROON_COLORS } from '@/lib/constants';
import { ParcelZone } from '@/lib/types';

interface HeaderProps {
  selectedZone: ParcelZone | 'all';
  onZoneChange: (zone: ParcelZone | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  onClearSearch: () => void;
  isAdminMode: boolean;
  onModeToggle: () => void;
  onAddParcel: () => void;
}

export function Header({
  selectedZone,
  onZoneChange,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onClearSearch,
  isAdminMode,
  onModeToggle,
  onAddParcel,
}: HeaderProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearchSubmit();
    }
  };

  return (
    <header 
      className="border-b bg-white shadow-sm border-gray-200 transition-colors"
      style={isAdminMode ? { 
        backgroundColor: '#fffbeb',
        borderBottomColor: CAMEROON_COLORS.yellow 
      } : undefined}
    >
      <div className="container mx-auto px-4 py-4">
        {/* Top row: Title and mode toggle */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: CAMEROON_COLORS.green }}
            >
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">
                  {UI_LABELS.appTitle}
                </h1>
                {isAdminMode && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-300">
                    <Shield className="w-3 h-3" />
                    Administration
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500">
                {UI_LABELS.appSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">
              {isAdminMode ? UI_LABELS.modeAdmin : UI_LABELS.modePublic}
            </span>
            <Switch
              checked={isAdminMode}
              onCheckedChange={onModeToggle}
              aria-label="Basculer le mode administration"
            />
          </div>
        </div>

        {/* Bottom row: Search and filters */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Search input with button */}
            <div className="relative flex-1 max-w-md flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder={UI_LABELS.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="pl-10 pr-8"
                />
                {searchQuery && (
                  <button
                    onClick={onClearSearch}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Effacer la recherche"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <Button
                onClick={onSearchSubmit}
                disabled={!searchQuery.trim()}
                className="whitespace-nowrap"
              >
                Rechercher
              </Button>
            </div>

            {/* Zone filter */}
            <Select value={selectedZone} onValueChange={onZoneChange}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder={UI_LABELS.zoneFilter} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{ZONE_LABELS.all}</SelectItem>
                <SelectItem value="yaounde">{ZONE_LABELS.yaounde}</SelectItem>
                <SelectItem value="douala">{ZONE_LABELS.douala}</SelectItem>
                <SelectItem value="kribi">{ZONE_LABELS.kribi}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Add Parcel button - only visible in admin mode, pushed to far right */}
          {isAdminMode && (
            <Button
              onClick={onAddParcel}
              className="gap-2 text-white hover:opacity-90 transition-opacity whitespace-nowrap"
              style={{ backgroundColor: CAMEROON_COLORS.green }}
            >
              <Plus className="w-4 h-4" />
              Nouvelle Parcelle
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
