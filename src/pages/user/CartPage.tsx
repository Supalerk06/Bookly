import { useEffect } from "react";
import {
  Form,
  Link,
  useActionData,
  useNavigation,
  useSearchParams,
} from "react-router";
import type { checkoutAction } from "../../actions/cartActions";
import { Button, buttonClasses } from "../../components/Button";
import { CartItemRow } from "../../components/CartItemRow";
import { EmptyState } from "../../components/EmptyState";
import { Icon } from "../../components/Icon";
import { PageContainer } from "../../components/PageContainer";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/format";

export function CartPage() {
  const { items, totalItems, totalPrice, increase, decrease, removeItem, clear } =
    useCart();
  const [searchParams] = useSearchParams();
  const navigation = useNavigation();
  const actionData = useActionData<typeof checkoutAction>();

  const isOrdered = searchParams.get("ordered") === "1";
  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    if (isOrdered && items.length > 0) {
      clear();
    }
  }, [isOrdered, items.length, clear]);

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

      {isOrdered ? (
        <div
          className="rounded-lg border border-secondary bg-secondary-container p-4 flex items-center justify-between gap-4"
          role="status"
        >
          <div className="flex items-center gap-3">
            <Icon
              name="check_circle"
              className="text-[22px] text-on-secondary-container shrink-0"
            />
            <div>
              <p className="font-label text-label-lg text-on-secondary-container">
                Order placed
              </p>
              <p className="font-body text-body-md text-on-secondary-container">
                Thank you for shopping with Bookly. Your books are being
                prepared for dispatch.
              </p>
            </div>
          </div>
          <Link
            to="/books"
            className="font-label text-label-md text-on-secondary-container underline shrink-0"
          >
            Browse books
          </Link>
        </div>
      ) : null}

      {actionData && "error" in actionData ? (
        <div
          className="rounded-lg border border-error bg-error-container p-4 flex items-center gap-3"
          role="alert"
        >
          <Icon
            name="error_outline"
            className="text-[20px] text-on-error-container shrink-0"
          />
          <p className="font-body text-body-md text-on-error-container">
            {actionData.error}
          </p>
        </div>
      ) : null}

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
                <Form method="post">
                  <input
                    type="hidden"
                    name="cart"
                    value={JSON.stringify(items)}
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full py-3"
                  >
                    {isSubmitting ? "Placing order..." : "Checkout"}
                  </Button>
                </Form>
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
