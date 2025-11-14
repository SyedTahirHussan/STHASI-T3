'use client';

import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { WifiOff, Wifi, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface OfflineIndicatorProps {
  className?: string;
}

export function OfflineIndicator({ className }: OfflineIndicatorProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [showIndicator, setShowIndicator] = useState(false);

  useEffect(() => {
    // Simulate offline/online status for demo
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Back online', {
        description: 'Syncing changes...',
      });
      setTimeout(() => setShowIndicator(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowIndicator(true);
      toast.error('You are offline', {
        description: 'Changes will be saved locally',
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleRetry = () => {
    toast.info('Checking connection...');
    // Simulate connection check
    setTimeout(() => {
      if (Math.random() > 0.5) {
        setIsOnline(true);
        setShowIndicator(false);
        toast.success('Connected!');
      } else {
        toast.error('Still offline');
      }
    }, 1000);
  };

  if (!showIndicator && isOnline) return null;

  return (
    <div
      className={cn(
        'fixed top-4 right-4 z-50 animate-in slide-in-from-top-2',
        className
      )}
    >
      <div className="flex items-center gap-2 bg-background border rounded-lg shadow-lg p-3">
        {isOnline ? (
          <>
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium">Online</span>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300">
              Connected
            </Badge>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <WifiOff className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium">Offline</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleRetry}>
              <RefreshCw className="h-3 w-3 mr-1" />
              Retry
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
