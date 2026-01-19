import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MessageSquare, Mail } from 'lucide-react';
import { DeadlineCountdown } from './deadline-countdown';
import type { Task } from '@/lib/types';

type TaskCardProps = {
  task: Task;
};

const sourceIcons = {
  WhatsApp: <MessageSquare className="h-4 w-4" />,
  Gmail: <Mail className="h-4 w-4" />,
};

export function TaskCard({ task }: TaskCardProps) {
  return (
    <Card className="animate-in fade-in-0 slide-in-from-bottom-4 duration-300 bg-card/70 backdrop-blur-xl border border-border/50 hover:border-primary/50 transition-all ease-in-out hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20">
      <CardHeader className="p-4">
        <CardTitle className="text-base">{task.title}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-2 text-xs">
          {sourceIcons[task.source]}
          <span>Source: {task.source}</span>
        </CardDescription>
      </CardHeader>
      <CardFooter className="p-4 pt-0">
        <DeadlineCountdown deadline={task.deadline} />
      </CardFooter>
    </Card>
  );
}
