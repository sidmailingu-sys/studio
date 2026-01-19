import { StatusIndicator } from '@/components/status-indicator';

export function AppHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-10 flex h-16 items-center justify-between border-b border-border/50 bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <h1 className="text-xl font-bold text-glow font-headline">
        AutoKaksha
      </h1>
      <StatusIndicator />
    </header>
  );
}
