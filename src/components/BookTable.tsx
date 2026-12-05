import { useState } from "react";
import { Link } from "react-router";
import type { Book } from "../types";
import { getCoverTone } from "../utils/cover";
import { formatPrice } from "../utils/format";
import { buttonClasses } from "./Button";

interface BookTableProps {
  books: Book[];
  categories: Map<number, string>;
  onDelete: (book: Book) => void;
}

function BookThumb({ book, className }: { book: Book; className: string }) {
  const [imgError, setImgError] = useState(false);
  const showFallback = !book.imageUrl || imgError;

  return (
    <div
      className={`aspect-[2/3] rounded-sm ${getCoverTone(book.id)} border border-outline overflow-hidden ${className}`}
    >
      {!showFallback ? (
        <img
          src={book.imageUrl}
          alt={book.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : null}
    </div>
  );
}

export function BookTable({ books, categories, onDelete }: BookTableProps) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block bg-surface border border-outline rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline bg-background/60">
              <th scope="col" className="py-3.5 px-4 w-16">
                <span className="font-label text-label-md text-on-surface-muted">
                  Cover
                </span>
              </th>
              <th scope="col" className="py-3.5 px-4">
                <span className="font-label text-label-md text-on-surface-muted">
                  Title
                </span>
              </th>
              <th scope="col" className="py-3.5 px-4">
                <span className="font-label text-label-md text-on-surface-muted">
                  Author
                </span>
              </th>
              <th scope="col" className="py-3.5 px-4">
                <span className="font-label text-label-md text-on-surface-muted">
                  Category
                </span>
              </th>
              <th scope="col" className="py-3.5 px-4">
                <span className="font-label text-label-md text-on-surface-muted">
                  Price
                </span>
              </th>
              <th scope="col" className="py-3.5 px-4 text-right">
                <span className="font-label text-label-md text-on-surface-muted">
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {books.map((book) => {
              const categoryName =
                categories.get(book.categoryId) ?? "Uncategorized";
              return (
                <tr
                  key={book.id}
                  className="hover:bg-surface-hover transition-colors duration-state-change"
                >
                  <td className="py-3 px-4">
                    <BookThumb book={book} className="w-9" />
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-headline text-title-md text-on-surface">
                      {book.title}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-body text-body-md text-on-surface-muted">
                      {book.author}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container whitespace-nowrap">
                      {categoryName}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-body text-body-md text-on-surface tabular-nums">
                      {formatPrice(book.price)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        to={`/admin/books/edit/${book.id}`}
                        className={buttonClasses("secondary", "sm")}
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => onDelete(book)}
                        className="px-2 py-1.5 rounded-md font-label text-label-md text-error hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="md:hidden flex flex-col gap-gutter-md">
        {books.map((book) => {
          const categoryName =
            categories.get(book.categoryId) ?? "Uncategorized";
          return (
            <article
              key={book.id}
              className="bg-surface border border-outline rounded-lg p-4 flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <BookThumb book={book} className="w-12 shrink-0" />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <h2 className="font-headline text-title-md text-on-surface">
                    {book.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {book.author}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                      {categoryName}
                    </span>
                    <span className="font-body text-title-md text-on-surface tabular-nums">
                      {formatPrice(book.price)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-outline">
                <Link
                  to={`/admin/books/edit/${book.id}`}
                  className={buttonClasses("secondary", "sm")}
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(book)}
                  className="px-2 py-1.5 rounded-md font-label text-label-md text-error hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
