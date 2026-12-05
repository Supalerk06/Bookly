import { NavLink, Outlet } from "react-router";

const adminNavClass = ({ isActive }: { isActive: boolean }) =>
  [
    "font-label text-label-md transition-colors duration-state-change",
    isActive
      ? "text-on-surface underline underline-offset-4 decoration-primary"
      : "text-on-surface-muted hover:text-on-surface",
  ].join(" ");

export function AdminLayout() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-outline bg-background">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-3 flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
            Admin mode
          </span>
          <nav aria-label="Admin navigation" className="flex items-center gap-6">
            <NavLink to="/admin/books" end className={adminNavClass}>
              All books
            </NavLink>
            <NavLink to="/admin/books/create" className={adminNavClass}>
              Add book
            </NavLink>
          </nav>
        </div>
      </div>

      <Outlet />
    </div>
  );
}
