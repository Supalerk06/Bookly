import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { HttpError } from "../api/client";
import { buttonClasses } from "../components/Button";
import { Icon } from "../components/Icon";
import { NotFoundPage } from "./NotFoundPage";

export function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFoundPage />;
  }

  let statusLabel: string | null = null;
  let message = "Something went wrong while loading this page.";

  if (isRouteErrorResponse(error)) {
    statusLabel = `${error.status}`;
    message = error.statusText || String(error.data || "") || message;
  } else if (error instanceof HttpError) {
    statusLabel = `${error.status}`;
    message = error.message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-gutter-md py-section bg-background">
      <section className="w-full max-w-md bg-surface border border-outline rounded-lg p-8 flex flex-col items-center text-center gap-4">
        <Icon name="error_outline" className="text-[36px] text-error" />
        {statusLabel ? (
          <span className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label text-label-sm tabular-nums">
            {statusLabel}
          </span>
        ) : null}
        <h1 className="font-headline text-headline-lg text-on-surface">
          Something went wrong
        </h1>
        <p className="font-body text-body-md text-on-surface-muted text-pretty">
          {message}
        </p>
        <p className="font-body text-body-md text-on-surface-muted text-pretty">
          Is json-server running? (<code>npm run server</code>)
        </p>
        <Link to="/books" className={buttonClasses("primary", "md", "mt-2")}>
          Back to books
        </Link>
      </section>
    </main>
  );
}
