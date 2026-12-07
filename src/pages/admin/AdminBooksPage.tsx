import { useState } from "react";
import { Form, Link, useLoaderData, useSearchParams } from "react-router";
import { BookTable } from "../../components/BookTable";
import { Button, buttonClasses } from "../../components/Button";
import { ConfirmModal } from "../../components/ConfirmModal";
import { EmptyState } from "../../components/EmptyState";
import { Icon } from "../../components/Icon";
import { PageContainer } from "../../components/PageContainer";
import type { adminBooksLoader } from "../../loaders/adminBookLoaders";
import type { Book } from "../../types";

export function AdminBooksPage() {
  const { books, categories } = useLoaderData<typeof adminBooksLoader>();
  const [searchParams] = useSearchParams();
  const [pendingDelete, setPendingDelete] = useState<Book | null>(null);

  const savedStatus = searchParams.get("saved");
  const savedMessages: Record<string, string> = {
    created: "Book added.",
    updated: "Book updated.",
    deleted: "Book deleted.",
  };
  const savedMessage = savedStatus ? savedMessages[savedStatus] : undefined;

  const categoryMap = new Map<number, string>(
    categories.map((category) => [category.id, category.name]),
  );

  return (
    <PageContainer className="gap-gutter-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
            Manage books
          </h1>
          <p className="font-body text-body-md text-on-surface-muted">
            {books.length} {books.length === 1 ? "title" : "titles"} currently
            in the Bookly catalog.
          </p>
        </div>

        <Link
          to="/admin/books/create"
          className={buttonClasses("primary", "md", "self-start sm:self-auto")}
        >
          <Icon name="add" className="text-[18px]" />
          <span>Add book</span>
        </Link>
      </div>

      {savedMessage ? (
        <div
          role="status"
          className="bg-secondary-container text-on-secondary-container border border-outline rounded-lg px-4 py-3 flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2 font-label text-label-md">
            <Icon name="check_circle" className="text-[18px]" />
            <span>{savedMessage}</span>
          </span>
          <Link
            to="/admin/books"
            aria-label="Dismiss notification"
            className="inline-flex items-center justify-center p-1 rounded-md hover:bg-surface-hover transition-colors duration-state-change"
          >
            <Icon name="close" className="text-[18px]" />
          </Link>
        </div>
      ) : null}

      {books.length === 0 ? (
        <EmptyState
          title="No books yet"
          description="Add your first book to get started."
          action={
            <Link
              to="/admin/books/create"
              className={buttonClasses("primary", "md")}
            >
              Add book
            </Link>
          }
        />
      ) : (
        <BookTable
          books={books}
          categories={categoryMap}
          onDelete={setPendingDelete}
        />
      )}

      <ConfirmModal
        open={pendingDelete !== null}
        title="Delete this book?"
        onClose={() => setPendingDelete(null)}
        actions={
          <>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setPendingDelete(null)}
            >
              Cancel
            </Button>
            {pendingDelete ? (
              <Form
                method="post"
                action={`/admin/books/${pendingDelete.id}/delete`}
                onSubmit={() => setPendingDelete(null)}
              >
                <Button type="submit" variant="danger" size="md">
                  Delete
                </Button>
              </Form>
            ) : null}
          </>
        }
      >
        You are about to delete{" "}
        <strong className="text-on-surface">{pendingDelete?.title}</strong>. This
        action cannot be undone.
      </ConfirmModal>
    </PageContainer>
  );
}
