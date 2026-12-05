export function Footer() {
  return (
    <footer className="border-t border-outline bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-2 text-on-surface-muted">
        <span className="font-headline text-title-md text-on-surface">
          Bookly
        </span>
        <p className="font-body text-body-md">
          An independent online bookshop. Prices in Thai baht (฿).
        </p>
      </div>
    </footer>
  );
}
