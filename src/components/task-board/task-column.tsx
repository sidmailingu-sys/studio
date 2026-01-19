import { TaskCard } from './task-card';
import type { Task } from '@/lib/types';

type TaskColumnProps = {
  title: string;
  tasks: Task[];
};

export function TaskColumn({ title, tasks }: TaskColumnProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold tracking-wider text-primary font-headline">
        {title.toUpperCase()}
      </h2>
      <div className="flex flex-col gap-4">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed border-border">
            <p className="text-sm text-muted-foreground">No tasks here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
