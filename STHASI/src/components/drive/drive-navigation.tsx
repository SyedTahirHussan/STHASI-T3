'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  LayoutGrid,
  Image,
  Users,
  FileText,
  Trash2,
  Star,
  ChevronRight,
  ChevronDown,
  Plus,
  PanelLeftClose,
  PanelLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DriveNavigationProps {
  activeView: 'all-files' | 'photos' | 'shared' | 'file-requests' | 'deleted';
  onViewChange: (view: 'all-files' | 'photos' | 'shared' | 'file-requests' | 'deleted') => void;
}

export function DriveNavigation({ activeView, onViewChange }: DriveNavigationProps) {
  const [starredExpanded, setStarredExpanded] = React.useState(true);
  const [untitledExpanded, setUntitledExpanded] = React.useState(true);
  const [collapsed, setCollapsed] = React.useState(false);

  const navItems = [
    { id: 'all-files' as const, label: 'All files', icon: LayoutGrid },
    { id: 'photos' as const, label: 'Photos', icon: Image },
    { id: 'shared' as const, label: 'Shared', icon: Users },
    { id: 'file-requests' as const, label: 'File requests', icon: FileText },
    { id: 'deleted' as const, label: 'Deleted files', icon: Trash2 },
  ];

  return (
    <div className={cn(
      'border-r flex flex-col bg-background transition-all duration-300',
      collapsed ? 'w-16' : 'w-60'
    )}>
      {/* Collapse Toggle Button */}
      <div className="p-2 border-b flex justify-end">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8"
        >
          {collapsed ? (
            <PanelLeft className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </Button>
      </div>

      {!collapsed && (
        <>
          {/* Home Heading */}
          <div className="px-4 py-3 border-b">
            <h2 className="text-sm font-semibold">Home</h2>
          </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-2">
        <div className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <Button
                key={item.id}
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start gap-3 px-3',
                  isActive && 'bg-muted'
                )}
                onClick={() => onViewChange(item.id)}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            );
          })}
        </div>

        {/* Quick Access */}
        <div className="mt-6">
          <div className="flex items-center justify-between px-3 py-2">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Quick access
            </h3>
            <Button variant="ghost" size="icon" className="h-5 w-5">
              <Plus className="w-3 h-3" />
            </Button>
          </div>

          {/* Starred */}
          <div className="mt-1">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 px-3"
              onClick={() => setStarredExpanded(!starredExpanded)}
            >
              {starredExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
              <Star className="w-4 h-4" />
              <span className="text-sm">Starred</span>
            </Button>
          </div>

          {/* Untitled */}
          <div className="mt-1">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 px-3"
              onClick={() => setUntitledExpanded(!untitledExpanded)}
            >
              {untitledExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
              <span className="text-sm">Untitled</span>
            </Button>
            {untitledExpanded && (
              <div className="ml-8 mt-2 px-3 py-2">
                <p className="text-xs text-muted-foreground italic">
                  Drag important items here.
                </p>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Storage Meter - Bottom */}
      <div className="p-4 border-t">
        <div className="bg-primary/10 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <LayoutGrid className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold">Explore free features</p>
              <p className="text-[10px] text-muted-foreground">46.27 MB of 2 GB</p>
            </div>
          </div>
          <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[2.3%]" />
          </div>
        </div>
      </div>
        </>
      )}

      {/* Collapsed State - Icon Only */}
      {collapsed && (
        <nav className="flex-1 px-2 py-4">
          <div className="space-y-2">
            <Button
              variant={activeView === 'all-files' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => onViewChange('all-files')}
              className="w-full h-10"
              title="All files"
            >
              <LayoutGrid className="w-5 h-5" />
            </Button>
            <Button
              variant={activeView === 'photos' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => onViewChange('photos')}
              className="w-full h-10"
              title="Photos"
            >
              <Image className="w-5 h-5" />
            </Button>
            <Button
              variant={activeView === 'shared' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => onViewChange('shared')}
              className="w-full h-10"
              title="Shared"
            >
              <Users className="w-5 h-5" />
            </Button>
            <Button
              variant={activeView === 'file-requests' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => onViewChange('file-requests')}
              className="w-full h-10"
              title="File requests"
            >
              <FileText className="w-5 h-5" />
            </Button>
            <Button
              variant={activeView === 'deleted' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => onViewChange('deleted')}
              className="w-full h-10"
              title="Deleted files"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}
