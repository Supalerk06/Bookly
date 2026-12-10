import { useState } from "react";
import { Link, NavLink, useRouteLoaderData } from "react-router";
import type { cartLoader } from "../loaders/cartLoaders";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";

const desktopNavClass = ({ isActive }: { isActive: boolean }) =>
  [
    "py-1 border-b-2 inline-flex items-center gap-1.5 font-label text-label-lg transition-colors duration-state-change",
    isActive
      ? "border-primary text-on-surface"
      : "border-transparent hover:border-outline text-on-surface-muted hover:text-on-surface",
  ].join(" ");

const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
  [
    "py-2 font-label text-label-lg",
    isActive ? "text-primary" : "text-on-surface",
  ].join(" ");

export function Navbar() {
  const rootData = useRouteLoaderData<typeof cartLoader>("root");
  const totalItems =
    rootData?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-surface border-b border-outline sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg h-16 flex items-center justify-between gap-4">
        <Link
          to="/books"
          className="inline-flex items-center gap-2 font-headline text-headline-md text-on-surface tracking-tight"
        >
          <Icon name="auto_stories" className="text-[24px] text-primary" />
          <span>Bookly</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <NavLink to="/books" className={desktopNavClass}>
            <Icon name="menu_book" className="text-[18px]" />
            <span>Books</span>
          </NavLink>

          <NavLink to="/cart" className={desktopNavClass}>
            <Icon name="shopping_bag" className="text-[18px]" />
            <span>Cart</span>
            {totalItems > 0 ? (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm tabular-nums">
                {totalItems}
              </span>
            ) : null}
          </NavLink>

          <NavLink to="/admin" className={desktopNavClass}>
            <Icon name="admin_panel_settings" className="text-[18px]" />
            <span>Admin</span>
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-outline bg-background text-on-surface cursor-pointer"
          >
            <Icon name={mobileOpen ? "close" : "menu"} className="text-[20px]" />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline px-gutter-md py-3 flex flex-col gap-2 bg-surface"
        >
          <NavLink
            to="/books"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `inline-flex items-center gap-2 ${mobileNavClass({ isActive })}`
            }
          >
            <Icon name="menu_book" className="text-[18px]" />
            <span>Books</span>
          </NavLink>

          <NavLink
            to="/cart"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center justify-between ${mobileNavClass({ isActive })}`
            }
          >
            <span className="inline-flex items-center gap-2">
              <Icon name="shopping_bag" className="text-[18px]" />
              <span>Cart</span>
            </span>
            {totalItems > 0 ? (
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm tabular-nums">
                {totalItems}
              </span>
            ) : null}
          </NavLink>

          <NavLink
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `inline-flex items-center gap-2 ${mobileNavClass({ isActive })}`
            }
          >
            <Icon name="admin_panel_settings" className="text-[18px]" />
            <span>Admin</span>
          </NavLink>
        </nav>
      ) : null}
    </header>
  );
}
