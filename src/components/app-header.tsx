'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { SettingsDialog } from './settings-dialog';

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
        <Link href="/">
          <h1 className="font-heading text-3xl tracking-wider text-white cursor-pointer transition-colors hover:text-primary">
            ANUSMARAK
          </h1>
        </Link>
        <p className="mt-1 text-xs font-bold tracking-[0.3em] text-gray-500">
          HAKLA SYSTEMS
        </p>
      </div>
      
      <div className="flex items-center gap-4">
        <Link href="/planner">
            <Button variant="ghost" className="glass-card rounded-full border-white/5 h-auto px-6 py-3 text-gray-300 hover:text-white">
                <CalendarDays className="h-4 w-4 mr-2" />
                <span className="text-xs font-semibold tracking-wide">PLANNER</span>
            </Button>
        </Link>
        <SettingsDialog />
        <div className="glass-card flex items-center gap-4 rounded-full border-white/5 px-6 py-3">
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
      </div>
    </header>
  );
}
