'use client';

import { useEffect, useRef, useState } from 'react';
import { format } from 'date-fns';
import type { Log } from '@/lib/types';
import { initialLogs } from '@/lib/mock-data';
import { ScrollArea } from '@/components/ui/scroll-area';

const mockNewLogs = [
  "Scanned WhatsApp: 'Team meeting at 4 PM today.'",
  "Intent Detected: Calendar Event",
  "Memory Updated. Event added to calendar.",
  "Scanned Gmail: 'Invoice #5829 from Acme Corp'",
  "Intent Detected: Finance",
  "Memory Updated. Marked for payment.",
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
        message: `[${format(new Date(), 'hh:mm:ss a')}] ${randomLogMessage}`,
      };
      setLogs((prevLogs) => [...prevLogs, newLog]);
    }, 7000); // Add a new log every 7 seconds

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [logs]);

  return (
    <div className="h-full rounded-lg bg-black/80 p-4 font-code text-sm text-success backdrop-blur-sm">
      <h3 className="mb-2 text-base font-semibold text-white/90">Live Terminal</h3>
      <ScrollArea className="h-[calc(100%-2rem)]" ref={scrollAreaRef}>
        <div className="flex flex-col gap-1">
          {logs.map((log) => (
            <p key={log.id} className="whitespace-pre-wrap break-words">
              <span className="text-muted-foreground/80 mr-2">
                {format(log.timestamp, 'HH:mm:ss')}
              </span>
              {log.message.split('] ')[1] || log.message}
            </p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
