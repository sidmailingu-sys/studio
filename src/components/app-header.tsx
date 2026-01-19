'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function AppHeader() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsOnline(Math.random() > 0.1);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <header className="z-50 flex h-24 items-center justify-between px-10 border-b border-white/5">
      <div>
        <h1 className="font-heading text-3xl tracking-wider text-white">
          ANUSMARAK
        </h1>
        <p className="mt-1 text-xs font-bold tracking-[0.3em] text-gray-500">
          HAKLA SYSTEMS
        </p>
      </div>
      
      <div className="glass-card flex items-center gap-4 rounded-full border border-white/5 px-6 py-2">
        <div className="flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            {isOnline && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>}
            <span className={cn("relative inline-flex rounded-full h-2 w-2", isOnline ? 'bg-primary' : 'bg-destructive')}></span>
          </div>
          <span className="text-xs font-semibold tracking-wide text-gray-300">
            {isOnline ? 'SYSTEM ACTIVE' : 'SYSTEM OFFLINE'}
          </span>
        </div>
      </div>
    </header>
  );
}
