import { useLoaderData } from "react-router";
import { PageContainer } from "../../components/PageContainer";
import type { bookDetailLoader } from "../../actions/bookLoaders";

// TODO [A]: build from stitch_bookly_bookstore_web_app/book_detail/code.html
export function BookDetailPage() {
  const { book } = useLoaderData<typeof bookDetailLoader>();

  return (
    <PageContainer>
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          {book ? book.title : "Book detail"}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Work in progress
        </p>
      </section>
    </PageContainer>
  );
}
