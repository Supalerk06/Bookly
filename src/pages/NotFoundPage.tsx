import { Link } from "react-router";
import { buttonClasses } from "../components/Button";

export function NotFoundPage() {
  return (
    <div className="flex items-center justify-center px-gutter-md py-section">
      <section className="w-full max-w-md bg-surface border border-outline rounded-lg p-8 flex flex-col items-center text-center gap-4">
        <span className="font-label text-label-md text-on-surface-muted tabular-nums">
          404
        </span>
        <h1 className="font-headline text-headline-lg text-on-surface">
          Page not found
        </h1>
        <p className="font-body text-body-md text-on-surface-muted text-pretty">
          The shelf or book you are looking for could not be found.
        </p>
        <Link to="/books" className={buttonClasses("primary", "md", "mt-2")}>
          Back to books
        </Link>
      </section>
    </div>
  );
}
