import { Link } from "react-router";
import { buttonClasses } from "../components/Button";
import { PageContainer } from "../components/PageContainer";

// TODO [A]: build from stitch_bookly_bookstore_web_app/404_page_not_found/code.html
export function NotFoundPage() {
  return (
    <PageContainer>
      <section className="flex flex-col items-start gap-4 max-w-lg">
        <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
          404
        </span>
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          Page not found
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/books" className={buttonClasses("primary", "md")}>
          Back to books
        </Link>
      </section>
    </PageContainer>
  );
}
