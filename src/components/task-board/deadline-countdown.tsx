'use client';

import { useState, useEffect } from 'react';
import { differenceInDays, formatDistanceToNowStrict, isPast } from 'date-fns';
import { cn } from '@/lib/utils';
import { Clock } from 'lucide-react';

type DeadlineCountdownProps = {
  deadline: string;
};

export function DeadlineCountdown({ deadline }: DeadlineCountdownProps) {
  const [timeLeft, setTimeLeft] = useState('');
  const [colorClass, setColorClass] = useState('text-success');

  useEffect(() => {
    const deadlineDate = new Date(deadline);
    
    const updateCountdown = () => {
      const now = new Date();
      if (isPast(deadlineDate)) {
        setTimeLeft('Past due');
        setColorClass('text-muted-foreground');
        return;
      }

      const daysRemaining = differenceInDays(deadlineDate, now);
      
      const formattedTimeLeft = formatDistanceToNowStrict(deadlineDate, { addSuffix: true });
      setTimeLeft(formattedTimeLeft);

      if (daysRemaining < 3) {
        setColorClass('text-destructive');
      } else if (daysRemaining < 7) {
        setColorClass('text-yellow-500'); // Warning color
      } else {
        setColorClass('text-success');
      }
    };

    updateCountdown();
    const intervalId = setInterval(updateCountdown, 60000); // Update every minute

    return () => clearInterval(intervalId);
  }, [deadline]);

  return (
    <div className={cn('flex items-center gap-2 text-xs font-medium', colorClass)}>
      <Clock className="h-3 w-3" />
      <span>{timeLeft}</span>
    </div>
  );
}
