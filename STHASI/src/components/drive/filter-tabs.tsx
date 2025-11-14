'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Clock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export type FilterTab = 'recents' | 'starred';

interface FilterTabsProps {
  activeTab: FilterTab;
  onTabChange: (tab: FilterTab) => void;
}

export function FilterTabs({ activeTab, onTabChange }: FilterTabsProps) {
  const tabs = [
    {
      id: 'recents' as FilterTab,
      label: 'Recents',
      icon: Clock,
    },
    {
      id: 'starred' as FilterTab,
      label: 'Starred',
      icon: Star,
    },
  ];

  return (
    <div className="flex items-center gap-1">
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <Button
            key={tab.id}
            variant="ghost"
            size="sm"
            onClick={() => onTabChange(tab.id)}
            className={cn(
              'gap-2',
              isActive && 'bg-muted'
            )}
          >
            <Icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
