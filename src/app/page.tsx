import { AppHeader } from '@/components/app-header';
import { LiveTerminal } from '@/components/live-terminal';
import { TaskBoard } from '@/components/task-board/task-board';

export default function Home() {
  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader />
      <main className="flex-1 overflow-hidden">
        <div className="grid h-full grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-2 overflow-y-auto">
            <div className="p-4 sm:p-6 lg:p-8">
              <TaskBoard />
            </div>
          </div>
          <div className="hidden h-full border-l border-border/50 lg:block">
            <div className="h-full p-4">
              <LiveTerminal />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
