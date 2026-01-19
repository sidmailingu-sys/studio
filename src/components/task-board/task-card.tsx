import { isToday, isTomorrow, differenceInDays } from 'date-fns';
import type { Task } from '@/lib/types';

type TaskCardProps = {
  task: Task;
  animationDelay?: string;
};

const sourceIcons = {
  WhatsApp: '💬',
  Gmail: '✉️',
};

const getDeadlineBadge = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const now = new Date();
    
    if (isToday(deadlineDate)) {
        return <span className="text-xs font-bold bg-destructive/20 text-destructive px-3 py-1 rounded-full border border-destructive/20">TODAY</span>;
    }
    if (isTomorrow(deadlineDate)) {
        return <span className="text-xs font-bold bg-primary/20 text-primary px-3 py-1 rounded-full border border-primary/20">TOMORROW</span>;
    }
    const daysLeft = differenceInDays(deadlineDate, now);
    if (daysLeft > 0) {
        return <span className="text-xs font-bold text-gray-500 px-3 py-1">{daysLeft} DAYS LEFT</span>
    }
    return <span className="text-xs font-bold text-gray-500 px-3 py-1">PAST DUE</span>
}

export function TaskCard({ task, animationDelay = '0s' }: TaskCardProps) {
  return (
    <div className="glass-card p-6 animate-float" style={{ animationDelay }}>
        <div className="flex justify-between items-start mb-4">
            <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center">
                <span className="text-lg">{sourceIcons[task.source]}</span>
            </div>
            {getDeadlineBadge(task.deadline)}
        </div>
        <h3 className="font-heading text-lg mb-2 text-white/90">{task.title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4 h-12 overflow-hidden">
            {task.description}
        </p>
        <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-3/4"></div>
        </div>
    </div>
  );
}
