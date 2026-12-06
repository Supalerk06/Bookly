import { useState } from "react";
import { Link } from "react-router";
import type { CartItem } from "../types";
import { getCoverTone } from "../utils/cover";
import { formatPrice } from "../utils/format";
import { Icon } from "./Icon";

interface CartItemRowProps {
  item: CartItem;
  onIncrease: (bookId: number) => void;
  onDecrease: (bookId: number) => void;
  onRemove: (bookId: number) => void;
}

export function CartItemRow({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemRowProps) {
  const [imgError, setImgError] = useState(false);
  const showFallback = !item.imageUrl || imgError;

  return (
    <article className="bg-surface border border-outline rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4 min-w-0">
        <Link
          to={`/books/${item.bookId}`}
          className={`w-16 aspect-[2/3] shrink-0 rounded-md ${getCoverTone(item.bookId)} border border-outline relative overflow-hidden block`}
        >
          {showFallback ? (
            <div className="w-full h-full p-2 flex flex-col justify-end">
              <span className="font-headline text-label-sm text-cover-ink leading-tight line-clamp-2">
                {item.title}
              </span>
            </div>
          ) : (
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          )}
        </Link>

        <div className="flex flex-col gap-0.5 min-w-0">
          <Link
            to={`/books/${item.bookId}`}
            className="font-headline text-title-lg text-on-surface hover:text-primary transition-colors duration-state-change truncate"
          >
            {item.title}
          </Link>
          <p className="font-body text-body-md text-on-surface-muted tabular-nums">
            {formatPrice(item.price)} each
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-6">
        <div className="inline-flex items-center border border-outline rounded-md bg-background h-9 px-1">
          <button
            type="button"
            onClick={() => onDecrease(item.bookId)}
            aria-label={`Decrease quantity of ${item.title}`}
            className="w-7 h-7 inline-flex items-center justify-center rounded-md text-on-surface hover:bg-surface-hover cursor-pointer"
          >
            <Icon name="remove" className="text-[16px]" />
          </button>
          <span className="w-8 text-center font-label text-label-md tabular-nums text-on-surface">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => onIncrease(item.bookId)}
            aria-label={`Increase quantity of ${item.title}`}
            className="w-7 h-7 inline-flex items-center justify-center rounded-md text-on-surface hover:bg-surface-hover cursor-pointer"
          >
            <Icon name="add" className="text-[16px]" />
          </button>
        </div>

        <span className="font-body text-title-md text-on-surface tabular-nums min-w-[64px] text-right">
          {formatPrice(item.price * item.quantity)}
        </span>

        <button
          type="button"
          onClick={() => onRemove(item.bookId)}
          aria-label={`Remove ${item.title}`}
          className="w-8 h-8 inline-flex items-center justify-center rounded-md text-on-surface-muted hover:text-error transition-colors duration-state-change cursor-pointer"
        >
          <Icon name="delete_outline" className="text-[20px]" />
        </button>
      </div>
    </article>
  );
}
