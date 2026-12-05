import { Icon } from "./Icon";

export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col items-center justify-center gap-3 p-gutter-lg">
      <Icon name="auto_stories" className="text-[32px] text-primary" />
      <p className="font-body text-body-md text-on-surface-muted">
        Loading Bookly...
      </p>
    </div>
  );
}
