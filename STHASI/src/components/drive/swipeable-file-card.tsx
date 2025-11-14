'use client';

import React, { useState } from 'react';
import { useSwipeable } from 'react-swipeable';
import { DriveFile } from '@/types/drive';
import { Button } from '@/components/ui/button';
import { Eye, Share2, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SwipeableFileCardProps {
  file: DriveFile;
  children: React.ReactNode;
  onPreview?: () => void;
  onShare?: () => void;
  onDelete?: () => void;
}

export function SwipeableFileCard({
  file,
  children,
  onPreview,
  onShare,
  onDelete,
}: SwipeableFileCardProps) {
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);

  const SWIPE_THRESHOLD = 80;
  const MAX_SWIPE = 180;

  const handlers = useSwipeable({
    onSwiping: (eventData) => {
      if (eventData.dir === 'Left') {
        const offset = Math.min(Math.abs(eventData.deltaX), MAX_SWIPE);
        setSwipeOffset(offset);
        setIsSwiping(true);
      }
    },
    onSwiped: (eventData) => {
      if (eventData.dir === 'Left' && swipeOffset > SWIPE_THRESHOLD) {
        setSwipeOffset(MAX_SWIPE);
      } else {
        setSwipeOffset(0);
      }
      setIsSwiping(false);
    },
    trackMouse: false,
    trackTouch: true,
  });

  const handleAction = (action: () => void) => {
    action();
    setSwipeOffset(0);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Action Buttons (revealed on swipe) */}
      <div
        className="absolute right-0 top-0 h-full flex items-center gap-2 pr-4"
        style={{ width: `${MAX_SWIPE}px` }}
      >
        {onPreview && (
          <Button
            variant="ghost"
            size="icon"
            className="h-14 w-14 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex-shrink-0"
            onClick={() => handleAction(onPreview)}
          >
            <Eye className="h-5 w-5" />
          </Button>
        )}
        {onShare && (
          <Button
            variant="ghost"
            size="icon"
            className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex-shrink-0"
            onClick={() => handleAction(onShare)}
          >
            <Share2 className="h-5 w-5" />
          </Button>
        )}
        {onDelete && (
          <Button
            variant="ghost"
            size="icon"
            className="h-14 w-14 rounded-full bg-red-500 hover:bg-red-600 text-white flex-shrink-0"
            onClick={() => handleAction(onDelete)}
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Card Content */}
      <div
        {...handlers}
        className={cn(
          'relative bg-background transition-transform touch-pan-y',
          isSwiping ? 'transition-none' : 'duration-300 ease-out'
        )}
        style={{
          transform: `translateX(-${swipeOffset}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
