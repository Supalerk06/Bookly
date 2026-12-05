import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { buttonClasses } from "../components/Button";
import { PageContainer } from "../components/PageContainer";

// TODO [A]: build from stitch_bookly_bookstore_web_app/error_something_went_wrong/code.html
export function ErrorPage() {
  const error = useRouteError();

  let statusLabel = "Error";
  let message = "Something went wrong while loading this page.";

  if (isRouteErrorResponse(error)) {
    statusLabel = `${error.status}`;
    message = error.statusText || error.data || message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <PageContainer>
      <section className="flex flex-col items-start gap-4 max-w-lg">
        <span className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container font-label text-label-sm">
          {statusLabel}
        </span>
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          Something went wrong
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">{message}</p>
        <p className="font-body text-body-md text-on-surface-muted">
          Is json-server running? (<code>npm run server</code>)
        </p>
        <Link to="/books" className={buttonClasses("primary", "md")}>
          Back to books
        </Link>
      </section>
    </PageContainer>
  );
}
