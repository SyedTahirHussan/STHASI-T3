'use client';

import React from 'react';
import { SearchFilter } from '@/types/drive';
import { Search, Star, X, Pin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface SavedSearch {
  id: string;
  name: string;
  filter: SearchFilter;
  isPinned: boolean;
  createdAt: Date;
}

interface SavedSearchesProps {
  onApplySearch: (filter: SearchFilter) => void;
  className?: string;
}

export function SavedSearches({ onApplySearch, className }: SavedSearchesProps) {
  const [savedSearches, setSavedSearches] = React.useState<SavedSearch[]>([
    {
      id: '1',
      name: 'Recent PDFs',
      filter: {
        query: '',
        fileTypes: ['pdf'],
        tags: [],
        dateRange: {
          start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          end: new Date(),
        },
      },
      isPinned: true,
      createdAt: new Date('2024-11-01'),
    },
    {
      id: '2',
      name: 'Work Documents',
      filter: {
        query: 'work',
        fileTypes: ['document', 'pdf', 'spreadsheet'],
        tags: ['work'],
      },
      isPinned: false,
      createdAt: new Date('2024-10-28'),
    },
    {
      id: '3',
      name: 'Shared Images',
      filter: {
        query: '',
        fileTypes: ['image'],
        tags: [],
        isShared: true,
      },
      isPinned: true,
      createdAt: new Date('2024-10-15'),
    },
  ]);

  const handleApply = (search: SavedSearch) => {
    onApplySearch(search.filter);
  };

  const handleTogglePin = (id: string) => {
    setSavedSearches(prev =>
      prev.map(s => (s.id === id ? { ...s, isPinned: !s.isPinned } : s))
    );
  };

  const handleDelete = (id: string) => {
    setSavedSearches(prev => prev.filter(s => s.id !== id));
  };

  const pinnedSearches = savedSearches.filter(s => s.isPinned);
  const otherSearches = savedSearches.filter(s => !s.isPinned);

  return (
    <Card className={cn('', className)}>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Star className="h-5 w-5 text-yellow-500" />
          Saved Searches
        </CardTitle>
        <CardDescription>
          Quickly access your frequently used searches
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Pinned Searches */}
        {pinnedSearches.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Pinned
            </h4>
            {pinnedSearches.map(search => (
              <div
                key={search.id}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors group"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 justify-start gap-2 h-auto py-2"
                  onClick={() => handleApply(search)}
                >
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">{search.name}</div>
                    <div className="flex gap-1 mt-1">
                      {search.filter.fileTypes.slice(0, 2).map(type => (
                        <Badge key={type} variant="secondary" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                      {search.filter.fileTypes.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{search.filter.fileTypes.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100"
                  onClick={() => handleTogglePin(search.id)}
                >
                  <Pin className="h-3.5 w-3.5 fill-current text-yellow-500" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100"
                  onClick={() => handleDelete(search.id)}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Other Searches */}
        {otherSearches.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Saved
            </h4>
            {otherSearches.map(search => (
              <div
                key={search.id}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors group"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 justify-start gap-2 h-auto py-2"
                  onClick={() => handleApply(search)}
                >
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">{search.name}</div>
                    <div className="flex gap-1 mt-1">
                      {search.filter.fileTypes.slice(0, 2).map(type => (
                        <Badge key={type} variant="secondary" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                      {search.filter.fileTypes.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{search.filter.fileTypes.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100"
                  onClick={() => handleTogglePin(search.id)}
                >
                  <Pin className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100"
                  onClick={() => handleDelete(search.id)}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        )}

        {savedSearches.length === 0 && (
          <div className="text-center py-8">
            <Search className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No saved searches yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Save your searches to access them quickly
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
