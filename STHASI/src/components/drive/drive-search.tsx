'use client';

import React from 'react';
import { useDrive } from '@/contexts/drive-context';
import { SearchFilter, FileType } from '@/types/drive';
import { Search, X, Filter, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RecentSearchesDropdown } from './recent-searches-dropdown';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface DriveSearchProps {
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

export function DriveSearch({ inputRef }: DriveSearchProps = {}) {
  const { searchFilter, setSearchFilter } = useDrive();
  const [query, setQuery] = React.useState(searchFilter?.query || '');
  const [showFilters, setShowFilters] = React.useState(false);

  const fileTypes: { value: FileType; label: string }[] = [
    { value: 'image', label: 'Images' },
    { value: 'video', label: 'Videos' },
    { value: 'document', label: 'Documents' },
    { value: 'pdf', label: 'PDFs' },
    { value: 'code', label: 'Code' },
    { value: 'spreadsheet', label: 'Spreadsheets' },
    { value: 'presentation', label: 'Presentations' },
    { value: 'audio', label: 'Audio' },
    { value: 'archive', label: 'Archives' },
  ];

  const [selectedTypes, setSelectedTypes] = React.useState<FileType[]>(
    searchFilter?.fileTypes || []
  );

  const handleSearch = () => {
    if (!query && selectedTypes.length === 0) {
      setSearchFilter(null);
      return;
    }

    const filter: SearchFilter = {
      query,
      fileTypes: selectedTypes,
      tags: [],
    };

    setSearchFilter(filter);
  };

  const handleClear = () => {
    setQuery('');
    setSelectedTypes([]);
    setSearchFilter(null);
  };

  const toggleFileType = (type: FileType) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  React.useEffect(() => {
    if (!searchFilter) {
      setQuery('');
      setSelectedTypes([]);
    }
  }, [searchFilter]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <RecentSearchesDropdown onApplySearch={setSearchFilter}>
            <Input
              ref={inputRef}
              type="text"
              placeholder="Search files..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              onFocus={() => {/* Recent searches will show on click */}}
              className="pl-9 pr-9"
            />
          </RecentSearchesDropdown>
          {(query || searchFilter) && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
              onClick={handleClear}
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>

        <Popover open={showFilters} onOpenChange={setShowFilters}>
          <PopoverTrigger asChild>
            <Button
              variant={selectedTypes.length > 0 ? 'default' : 'outline'}
              size="icon"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64" align="end">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-3">File Types</h4>
                <div className="space-y-2">
                  {fileTypes.map(({ value, label }) => (
                    <div key={value} className="flex items-center gap-2">
                      <Checkbox
                        id={`type-${value}`}
                        checked={selectedTypes.includes(value)}
                        onCheckedChange={() => toggleFileType(value)}
                      />
                      <Label
                        htmlFor={`type-${value}`}
                        className="text-sm cursor-pointer flex-1"
                      >
                        {label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    handleSearch();
                    setShowFilters(false);
                  }}
                >
                  Apply
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedTypes([]);
                    setQuery('');
                  }}
                >
                  Clear
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Button onClick={handleSearch}>
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>

      {searchFilter && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="w-3 h-3" />
          <span>
            {selectedTypes.length > 0 && (
              <>
                {selectedTypes.length} type{selectedTypes.length > 1 ? 's' : ''}
              </>
            )}
            {searchFilter.query && selectedTypes.length > 0 && ' • '}
            {searchFilter.query && (
              <>searching for &quot;{searchFilter.query}&quot;</>
            )}
          </span>
        </div>
      )}
    </div>
  );
}
