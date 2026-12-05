import { useEffect, useId, type ReactNode } from "react";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  actions: ReactNode;
}

export function ConfirmModal({
  open,
  title,
  onClose,
  children,
  actions,
}: ConfirmModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/40 dark:bg-background/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-surface border border-outline p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={titleId} className="font-headline text-headline-md text-on-surface">
          {title}
        </h2>
        <div className="font-body text-body-md text-on-surface-muted">
          {children}
        </div>
        <div className="flex items-center justify-end gap-3 pt-2">{actions}</div>
      </div>
    </div>
  );
}
