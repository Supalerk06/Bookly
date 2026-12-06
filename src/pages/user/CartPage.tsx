import { Link } from "react-router";
import { Button, buttonClasses } from "../../components/Button";
import { CartItemRow } from "../../components/CartItemRow";
import { EmptyState } from "../../components/EmptyState";
import { PageContainer } from "../../components/PageContainer";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/format";

export function CartPage() {
  const { items, totalItems, totalPrice, increase, decrease, removeItem, clear } =
    useCart();

  return (
    <PageContainer className="gap-gutter-lg">
      <section className="flex flex-col gap-1">
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          Shopping cart
        </h1>
        <p className="font-body text-body-lg text-on-surface-muted">
          Review your selected books before placing an order.
        </p>
      </section>

      {items.length === 0 ? (
        <EmptyState
          icon="shopping_bag"
          title="Your cart is empty"
          description="Explore our shelves to find your next read."
          action={
            <Link to="/books" className={buttonClasses("primary")}>
              Browse books
            </Link>
          }
        />
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            {items.map((item) => (
              <CartItemRow
                key={item.bookId}
                item={item}
                onIncrease={increase}
                onDecrease={decrease}
                onRemove={removeItem}
              />
            ))}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-surface border border-outline rounded-lg p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-on-surface">
                Order summary
              </h2>

              <div className="flex flex-col gap-3 py-4 border-y border-outline">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface-muted">
                    Items
                  </span>
                  <span className="font-body text-body-md text-on-surface tabular-nums">
                    {totalItems}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-title-md text-on-surface">
                    Total
                  </span>
                  <span className="font-headline text-headline-md text-on-surface tabular-nums">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button type="button" variant="primary" className="w-full py-3">
                  Checkout
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={clear}
                  className="w-full py-2 text-on-surface-muted hover:text-on-surface"
                >
                  Clear cart
                </Button>
              </div>
            </div>
          </aside>
        </section>
      )}
    </PageContainer>
  );
}
