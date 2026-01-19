'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function StatusIndicator() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Simulate agent status changes from phone
    const intervalId = setInterval(() => {
      // More likely to be online
      setIsOnline(Math.random() > 0.1);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-3 w-3 items-center justify-center">
        {isOnline && (
          <div className="absolute h-3 w-3 animate-ping rounded-full bg-success" />
        )}
        <div
          className={cn(
            'h-2 w-2 rounded-full',
            isOnline ? 'bg-success' : 'bg-destructive'
          )}
        />
      </div>
      <span className="text-sm font-medium text-muted-foreground">
        {isOnline ? 'Agent Online' : 'Agent Offline'}
      </span>
    </div>
  );
}
