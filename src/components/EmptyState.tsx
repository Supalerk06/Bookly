import type { ReactNode } from "react";
import { Icon } from "./Icon";

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({
  icon = "menu_book",
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="bg-surface border border-outline rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
      <Icon name={icon} className="text-[36px] text-on-surface-muted" />
      <div className="flex flex-col gap-1">
        <h2 className="font-headline text-headline-md text-on-surface">
          {title}
        </h2>
        {description ? (
          <p className="font-body text-body-md text-on-surface-muted max-w-md">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
