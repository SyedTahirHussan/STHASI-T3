'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import type { ActiveUser } from './active-users-indicator';

interface UserCursor {
  userId: string;
  userName: string;
  color: string;
  x: number;
  y: number;
}

interface UserCursorsProps {
  users: ActiveUser[];
  containerRef?: React.RefObject<HTMLElement>;
}

export function UserCursors({ users, containerRef }: UserCursorsProps) {
  const [cursors, setCursors] = useState<UserCursor[]>([]);

  useEffect(() => {
    // Simulate cursor movements for demo
    const interval = setInterval(() => {
      const editingUsers = users.filter(u => u.status === 'editing');
      
      const newCursors = editingUsers.map(user => ({
        userId: user.id,
        userName: user.name,
        color: user.color,
        x: Math.random() * 80 + 10, // Random position between 10-90%
        y: Math.random() * 80 + 10,
      }));

      setCursors(newCursors);
    }, 2000);

    return () => clearInterval(interval);
  }, [users]);

  return (
    <>
      {cursors.map(cursor => (
        <div
          key={cursor.userId}
          className="fixed pointer-events-none z-50 transition-all duration-500 ease-out"
          style={{
            left: `${cursor.x}%`,
            top: `${cursor.y}%`,
          }}
        >
          {/* Cursor Icon */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            <path
              d="M5.5 3.5L19.5 11.5L11.5 13.5L9.5 21.5L5.5 3.5Z"
              fill={cursor.color}
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>

          {/* User Name Label */}
          <div
            className="ml-6 -mt-4 px-2 py-1 rounded text-xs font-medium text-white whitespace-nowrap shadow-lg"
            style={{ backgroundColor: cursor.color }}
          >
            {cursor.userName}
          </div>
        </div>
      ))}
    </>
  );
}
