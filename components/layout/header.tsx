'use client';

import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { UI_LABELS, ZONE_LABELS, CAMEROON_COLORS } from '@/lib/constants';
import { ParcelZone } from '@/lib/types';

interface HeaderProps {
  selectedZone: ParcelZone | 'all';
  onZoneChange: (zone: ParcelZone | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isAdminMode: boolean;
  onModeToggle: () => void;
}

export function Header({
  selectedZone,
  onZoneChange,
  searchQuery,
  onSearchChange,
  isAdminMode,
  onModeToggle,
}: HeaderProps) {
  return (
    <header className="border-b bg-white shadow-sm border-gray-200">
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
              <h1 className="text-xl font-bold text-gray-900">
                {UI_LABELS.appTitle}
              </h1>
              <p className="text-sm text-gray-500">
                {UI_LABELS.appSubtitle}
              </p>
            </div>
          </div>

          <Button
            variant={isAdminMode ? 'default' : 'outline'}
            onClick={onModeToggle}
            className="ml-4"
          >
            {isAdminMode ? UI_LABELS.modeAdmin : UI_LABELS.modePublic}
          </Button>
        </div>

        {/* Bottom row: Search and filters */}
        <div className="flex items-center gap-4">
          {/* Search input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder={UI_LABELS.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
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
      </div>
    </header>
  );
}
