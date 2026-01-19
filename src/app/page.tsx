import { AppHeader } from '@/components/app-header';
import { DynamicBackground } from '@/components/dynamic-background';
import { LiveTerminal } from '@/components/live-terminal';
import { TaskBoard } from '@/components/task-board/task-board';

export default function Home() {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden">
      <DynamicBackground />
      <div className="ambient-glow animate-blob top-0 left-0"></div>
      <div className="ambient-glow animate-blob bottom-0 right-0" style={{background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 70%)', animationDelay: '2s'}}></div>

      <AppHeader />

      <main className="flex-1 overflow-hidden p-10 pt-0">
        <div className="grid h-full grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8 overflow-y-auto">
            <TaskBoard />
          </div>
          <div className="hidden h-full lg:col-span-4 lg:block">
            <LiveTerminal />
          </div>
        </div>
      </main>
    </div>
  );
}
