import { useState } from "react";
import { Form, Link, useLoaderData, useNavigation } from "react-router";
import { Button } from "../../components/Button";
import { Icon } from "../../components/Icon";
import type { bookDetailLoader } from "../../loaders/bookLoaders";
import { getCoverTone } from "../../utils/cover";
import { formatPrice } from "../../utils/format";

export function BookDetailPage() {
  const { book, category } = useLoaderData<typeof bookDetailLoader>();
  const navigation = useNavigation();

  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  const categoryName = category?.name ?? "Uncategorized";
  const showFallback = !book.imageUrl || imgError;
  const isAdding =
    navigation.state === "submitting" &&
    navigation.formData?.get("intent") === "add";

  return (
    <div className="max-w-5xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl sm:py-section flex flex-col gap-gutter-xl">
      <div>
        <Link
          to="/books"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-muted hover:text-on-surface transition-colors duration-state-change"
        >
          <Icon name="arrow_back" className="text-[18px]" />
          <span>Back to books</span>
        </Link>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        <div className="md:col-span-5">
          <div
            className={`aspect-[2/3] w-full max-w-sm mx-auto rounded-lg ${getCoverTone(book.id)} border border-outline relative overflow-hidden`}
          >
            {showFallback ? (
              <div className="w-full h-full p-8 flex flex-col justify-between">
                <span className="font-label text-label-md text-cover-muted">
                  {categoryName}
                </span>
                <div className="flex flex-col gap-2 border-l-2 border-cover-ink/20 pl-4">
                  <span className="font-headline text-headline-lg text-cover-ink">
                    {book.title}
                  </span>
                  <span className="font-body text-body-lg text-cover-muted">
                    {book.author}
                  </span>
                </div>
              </div>
            ) : (
              <img
                src={book.imageUrl}
                alt={book.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-3">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md">
                {categoryName}
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface text-balance">
              {book.title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted">
              by {book.author}
            </p>
          </div>

          <div className="py-4 border-y border-outline flex items-baseline justify-between">
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {formatPrice(book.price)}
            </span>
            <span className="font-label text-label-md text-on-secondary-container">
              In stock
            </span>
          </div>

          <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
            {book.description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-2">
            <div className="inline-flex items-center justify-between border border-outline rounded-md bg-surface h-11 px-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-on-surface hover:bg-surface-hover disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Icon name="remove" className="text-[18px]" />
              </button>
              <span className="w-10 text-center font-label text-label-lg tabular-nums text-on-surface">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-on-surface hover:bg-surface-hover cursor-pointer"
              >
                <Icon name="add" className="text-[18px]" />
              </button>
            </div>

            <Form method="post" action="/cart" className="flex-1">
              <input type="hidden" name="intent" value="add" />
              <input type="hidden" name="bookId" value={book.id} />
              <input type="hidden" name="title" value={book.title} />
              <input type="hidden" name="price" value={book.price} />
              <input type="hidden" name="imageUrl" value={book.imageUrl} />
              <input type="hidden" name="quantity" value={quantity} />
              <input
                type="hidden"
                name="redirectTo"
                value={`/books/${book.id}`}
              />
              <Button
                type="submit"
                variant="primary"
                disabled={isAdding}
                className="w-full h-11 px-6"
              >
                <Icon name="add_shopping_cart" className="text-[18px]" />
                <span>{isAdding ? "Adding..." : "Add to cart"}</span>
              </Button>
            </Form>
          </div>
        </div>
      </section>
    </div>
  );
}
