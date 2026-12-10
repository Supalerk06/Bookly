import { useState } from "react";
import { Form, Link } from "react-router";
import type { Book } from "../types";
import { getCoverTone } from "../utils/cover";
import { formatPrice } from "../utils/format";
import { Button } from "./Button";
import { Icon } from "./Icon";

interface BookCardProps {
  book: Book;
  categoryName: string;
}

export function BookCard({ book, categoryName }: BookCardProps) {
  const [imgError, setImgError] = useState(false);
  const showFallback = !book.imageUrl || imgError;

  return (
    <article className="bg-surface border border-outline rounded-lg p-3 sm:p-4 flex flex-col justify-between gap-4 hover:border-primary transition-colors duration-state-change">
      <Link to={`/books/${book.id}`} className="flex flex-col gap-3 group">
        <div
          className={`aspect-[2/3] w-full rounded-md ${getCoverTone(book.id)} border border-outline p-3 flex flex-col justify-between relative overflow-hidden`}
        >
          {showFallback ? (
            <>
              <div
                className="absolute inset-y-0 left-3 w-px bg-cover-ink/15"
                aria-hidden="true"
              />
              <span className="self-start relative z-10 px-2.5 py-1 rounded-full bg-surface/90 border border-outline font-label text-label-sm text-on-surface">
                {categoryName}
              </span>
              <Icon
                name="menu_book"
                className="text-[32px] text-cover-muted/60 self-center my-auto"
              />
              <span className="h-4" aria-hidden="true" />
            </>
          ) : (
            <>
              <img
                src={book.imageUrl}
                alt={book.title}
                loading="lazy"
                onError={() => setImgError(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="self-start relative z-10 px-2.5 py-1 rounded-full bg-surface/90 border border-outline font-label text-label-sm text-on-surface">
                {categoryName}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-title-lg text-on-surface line-clamp-1 group-hover:text-primary transition-colors duration-state-change">
            {book.title}
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            {book.author}
          </p>
          <p className="font-title text-title-md text-on-surface tabular-nums">
            {formatPrice(book.price)}
          </p>
          <p className="font-body text-body-md text-on-surface-muted line-clamp-2 mt-1">
            {book.description}
          </p>
        </div>
      </Link>

      <footer>
        <Form method="post" action="/cart">
          <input type="hidden" name="intent" value="add" />
          <input type="hidden" name="bookId" value={book.id} />
          <input type="hidden" name="title" value={book.title} />
          <input type="hidden" name="price" value={book.price} />
          <input type="hidden" name="imageUrl" value={book.imageUrl} />
          <input type="hidden" name="quantity" value="1" />
          <input type="hidden" name="redirectTo" value="/books" />
          <Button
            type="submit"
            variant="primary"
            size="sm"
            className="w-full py-2.5"
          >
            <Icon name="add_shopping_cart" className="text-[16px]" />
            <span>Add to cart</span>
          </Button>
        </Form>
      </footer>
    </article>
  );
}
