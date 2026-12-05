import { PageContainer } from "../../components/PageContainer";

// TODO [A]: build from stitch_bookly_bookstore_web_app/shopping_cart/code.html
export function CartPage() {
  return (
    <PageContainer>
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          Shopping cart
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Work in progress
        </p>
      </section>
    </PageContainer>
  );
}
