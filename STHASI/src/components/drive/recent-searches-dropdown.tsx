'use client';

import React from 'react';
import { SearchFilter } from '@/types/drive';
import { Clock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface RecentSearch {
  id: string;
  filter: SearchFilter;
  timestamp: Date;
}

interface RecentSearchesDropdownProps {
  onApplySearch: (filter: SearchFilter) => void;
  children: React.ReactNode;
  className?: string;
}

export function RecentSearchesDropdown({ 
  onApplySearch, 
  children,
  className 
}: RecentSearchesDropdownProps) {
  const [recentSearches, setRecentSearches] = React.useState<RecentSearch[]>([
    {
      id: '1',
      filter: {
        query: 'project proposal',
        fileTypes: ['pdf', 'document'],
        tags: [],
      },
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: '2',
      filter: {
        query: 'design',
        fileTypes: ['image'],
        tags: ['design', 'mockup'],
      },
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    },
    {
      id: '3',
      filter: {
        query: '',
        fileTypes: ['video'],
        tags: [],
      },
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    },
  ]);

  const [open, setOpen] = React.useState(false);

  const handleApply = (search: RecentSearch) => {
    onApplySearch(search.filter);
    setOpen(false);
  };

  const handleRemove = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRecentSearches(prev => prev.filter(s => s.id !== id));
  };

  const handleClearAll = () => {
    setRecentSearches([]);
  };

  const formatTimeAgo = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {children}
      </PopoverTrigger>
      <PopoverContent className={cn('w-80 p-0', className)} align="start">
        {recentSearches.length > 0 ? (
          <>
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-semibold">Recent Searches</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={handleClearAll}
              >
                Clear all
              </Button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {recentSearches.map((search) => (
                <button
                  key={search.id}
                  className="w-full px-4 py-3 text-left hover:bg-accent transition-colors group"
                  onClick={() => handleApply(search)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0 space-y-1">
                      {search.filter.query && (
                        <div className="text-sm font-medium truncate">
                          {search.filter.query}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1">
                        {search.filter.fileTypes.map(type => (
                          <Badge key={type} variant="secondary" className="text-xs">
                            {type}
                          </Badge>
                        ))}
                        {search.filter.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                        {!search.filter.query && 
                         search.filter.fileTypes.length === 0 && 
                         search.filter.tags.length === 0 && (
                          <span className="text-xs text-muted-foreground">
                            All files
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatTimeAgo(search.timestamp)}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 flex-shrink-0"
                      onClick={(e) => handleRemove(search.id, e)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="px-4 py-8 text-center">
            <Clock className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No recent searches</p>
            <p className="text-xs text-muted-foreground mt-1">
              Your search history will appear here
            </p>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
