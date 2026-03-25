import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Plus, X } from 'lucide-react';
import {
  COMMON_DELIVERABLES,
  COMMON_COORDINATE_SYSTEMS,
  AREA_UNITS,
  GSD_UNITS,
} from '@/lib/projectDefaults';

interface SummaryFieldsProps {
  captureDate: Date | undefined;
  onCaptureDateChange: (date: Date | undefined) => void;
  areaValue: string;
  areaUnit: string;
  onAreaValueChange: (v: string) => void;
  onAreaUnitChange: (u: string) => void;
  gsdValue: string;
  gsdUnit: string;
  onGsdValueChange: (v: string) => void;
  onGsdUnitChange: (u: string) => void;
  coordinateSystem: string;
  onCoordinateSystemChange: (v: string) => void;
  selectedDeliverables: string[];
  onDeliverablesChange: (d: string[]) => void;
}

import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const SummaryFields = ({
  captureDate,
  onCaptureDateChange,
  areaValue,
  areaUnit,
  onAreaValueChange,
  onAreaUnitChange,
  gsdValue,
  gsdUnit,
  onGsdValueChange,
  onGsdUnitChange,
  coordinateSystem,
  onCoordinateSystemChange,
  selectedDeliverables,
  onDeliverablesChange,
}: SummaryFieldsProps) => {
  const [customDeliverable, setCustomDeliverable] = useState('');
  const [customCoord, setCustomCoord] = useState(false);

  const toggleDeliverable = (d: string) => {
    if (selectedDeliverables.includes(d)) {
      onDeliverablesChange(selectedDeliverables.filter((x) => x !== d));
    } else {
      onDeliverablesChange([...selectedDeliverables, d]);
    }
  };

  const addCustomDeliverable = () => {
    const trimmed = customDeliverable.trim();
    if (trimmed && !selectedDeliverables.includes(trimmed)) {
      onDeliverablesChange([...selectedDeliverables, trimmed]);
      setCustomDeliverable('');
    }
  };

  const isPreset = COMMON_COORDINATE_SYSTEMS.includes(coordinateSystem as any);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Technical details shown in the summary card on the portal.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Capture Date Picker */}
        <div className="space-y-2">
          <Label>Capture Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !captureDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {captureDate ? format(captureDate, 'PPP') : 'Select date'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 z-[60]" align="start">
              <Calendar
                mode="single"
                selected={captureDate}
                onSelect={onCaptureDateChange}
                initialFocus
                className={cn('p-3 pointer-events-auto')}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Area with unit selector */}
        <div className="space-y-2">
          <Label>Area Covered</Label>
          <div className="flex gap-2">
            <Input
              value={areaValue}
              onChange={(e) => onAreaValueChange(e.target.value)}
              placeholder="18"
              className="flex-1"
              type="number"
              min="0"
              step="any"
            />
            <Select value={areaUnit} onValueChange={onAreaUnitChange}>
              <SelectTrigger className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AREA_UNITS.map((u) => (
                  <SelectItem key={u} value={u}>{u}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* GSD with unit selector */}
        <div className="space-y-2">
          <Label>Ground Sample Distance</Label>
          <div className="flex gap-2">
            <Input
              value={gsdValue}
              onChange={(e) => onGsdValueChange(e.target.value)}
              placeholder="1.2"
              className="flex-1"
              type="number"
              min="0"
              step="any"
            />
            <Select value={gsdUnit} onValueChange={onGsdUnitChange}>
              <SelectTrigger className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GSD_UNITS.map((u) => (
                  <SelectItem key={u} value={u}>{u}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Coordinate System dropdown + custom */}
        <div className="space-y-2">
          <Label>Coordinate System</Label>
          {!customCoord ? (
            <div className="flex gap-2">
              <Select
                value={isPreset ? coordinateSystem : ''}
                onValueChange={(v) => onCoordinateSystemChange(v)}
              >
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select system" />
                </SelectTrigger>
                <SelectContent>
                  {COMMON_COORDINATE_SYSTEMS.map((cs) => (
                    <SelectItem key={cs} value={cs}>{cs}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button type="button" variant="outline" size="sm" onClick={() => setCustomCoord(true)}>
                Custom
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Input
                value={coordinateSystem}
                onChange={(e) => onCoordinateSystemChange(e.target.value)}
                placeholder="e.g. EPSG:4326"
                className="flex-1"
              />
              <Button type="button" variant="outline" size="sm" onClick={() => setCustomCoord(false)}>
                Preset
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Deliverables checkboxes */}
      <div className="space-y-3">
        <Label>Deliverables</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {COMMON_DELIVERABLES.map((d) => (
            <label key={d} className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox
                checked={selectedDeliverables.includes(d)}
                onCheckedChange={() => toggleDeliverable(d)}
              />
              {d}
            </label>
          ))}
        </div>

        {/* Custom deliverables that aren't in the common list */}
        {selectedDeliverables.filter((d) => !COMMON_DELIVERABLES.includes(d as any)).length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selectedDeliverables
              .filter((d) => !COMMON_DELIVERABLES.includes(d as any))
              .map((d) => (
                <Badge key={d} variant="secondary" className="gap-1">
                  {d}
                  <button type="button" onClick={() => toggleDeliverable(d)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
          </div>
        )}

        {/* Add custom deliverable */}
        <div className="flex gap-2 max-w-sm">
          <Input
            value={customDeliverable}
            onChange={(e) => setCustomDeliverable(e.target.value)}
            placeholder="Add custom deliverable"
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomDeliverable())}
          />
          <Button type="button" variant="outline" size="icon" onClick={addCustomDeliverable}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SummaryFields;
