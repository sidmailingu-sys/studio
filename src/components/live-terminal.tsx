'use client';

import { useEffect, useRef, useState } from 'react';
import { format } from 'date-fns';
import type { Log } from '@/lib/types';
import { initialLogs } from '@/lib/mock-data';
import { ScrollArea } from '@/components/ui/scroll-area';

const mockNewLogs = [
  "Reading WhatsApp notification...",
  "Analyzed text pattern.",
  "New task object created.",
  "Memory updated via Firebase."
];

export function LiveTerminal() {
  const [logs, setLogs] = useState<Log[]>(initialLogs);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const randomLogMessage = mockNewLogs[Math.floor(Math.random() * mockNewLogs.length)];
      const newLog: Log = {
        id: `LOG-${Date.now()}`,
        timestamp: new Date(),
        message: randomLogMessage,
      };
      setLogs((prevLogs) => [newLog, ...prevLogs]);
    }, 4000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = 0;
        }
    }
  }, [logs]);

  return (
    <div className="flex h-full flex-col">
      <h2 className="mb-6 text-xl font-heading text-gray-200">LIVE FEED</h2>
      <div className="glass-card relative flex flex-1 flex-col overflow-hidden p-6">
        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
        
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="font-mono text-xs space-y-4 text-gray-400">
            {logs.map((log) => (
              <div key={log.id} className="flex gap-3">
                <span className="text-primary">{format(log.timestamp, 'HH:mm:ss')}</span>
                <span>{log.message}</span>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="mt-4 flex items-center gap-2 border-t border-white/5 pt-4">
          <span className="text-primary animate-pulse">●</span>
          <span className="text-xs tracking-widest text-primary/70 animate-pulse" style={{ animationDelay: '0.5s' }}>LISTENING FOR DATA...</span>
        </div>
      </div>
    </div>
  );
}
