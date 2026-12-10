import { useLoaderData } from "react-router";
import type { booksLoader } from "../../loaders/bookLoaders";
import { BookCard } from "../../components/BookCard";
import { EmptyState } from "../../components/EmptyState";
import { PageContainer } from "../../components/PageContainer";
import { SearchFilterBar } from "../../components/SearchFilterBar";
import { useBookFilter } from "../../context/BookFilterContext";

export function BookListPage() {
  const { books, categories } = useLoaderData<typeof booksLoader>();
  const { searchQuery, categoryId } = useBookFilter();

  const categoryMap = new Map<number, string>(
    categories.map((category) => [category.id, category.name]),
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      categoryId === null || book.categoryId === categoryId;
    const matchesQuery =
      !normalizedQuery ||
      book.title.toLowerCase().includes(normalizedQuery) ||
      book.author.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <PageContainer>
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface text-balance">
          Browse books
        </h1>
        <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
          A quiet shelf of fiction, science, and thoughtful non-fiction curated
          for unhurried reading.
        </p>
      </section>

      <SearchFilterBar categories={categories} />

      {filteredBooks.length === 0 ? (
        <EmptyState
          title="No books found"
          description="Try adjusting your search or category filter."
        />
      ) : (
        <section
          aria-label="Book catalog"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md sm:gap-gutter-lg items-stretch"
        >
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              categoryName={categoryMap.get(book.categoryId) ?? "Uncategorized"}
            />
          ))}
        </section>
      )}
    </PageContainer>
  );
}
