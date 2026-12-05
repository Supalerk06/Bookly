import type { Category } from "../types";
import { Icon } from "./Icon";

interface SearchFilterBarProps {
  categories: Category[];
}

export function SearchFilterBar({ categories }: SearchFilterBarProps) {
  // TODO [A]: sync search, category, and sort inputs with URL query params and debounce search

  return (
    <section
      aria-label="Filter and sort books"
      className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center"
    >
      <div className="md:col-span-6">
        <label className="relative flex items-center w-full">
          <span className="sr-only">Search books</span>
          <Icon
            name="search"
            className="text-[20px] text-on-surface-muted absolute left-3.5 pointer-events-none"
          />
          <input
            name="q"
            type="search"
            placeholder="Search by title or author..."
            className="w-full rounded-md pl-10 pr-3.5 py-2.5 bg-surface border border-outline text-on-surface placeholder:text-on-surface-muted font-body text-body-md focus:border-primary focus:outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 md:col-span-6 gap-gutter-md">
        <label className="relative flex items-center min-w-0">
          <span className="sr-only">Category</span>
          <Icon
            name="category"
            className="text-[18px] text-on-surface-muted absolute left-3 pointer-events-none"
          />
          <select
            name="category"
            defaultValue="all"
            className="w-full min-w-0 appearance-none truncate rounded-md pl-9 pr-8 py-2.5 bg-surface border border-outline text-on-surface font-body text-body-md focus:border-primary focus:outline-none cursor-pointer"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={String(category.id)}>
                {category.name}
              </option>
            ))}
          </select>
          <Icon
            name="expand_more"
            className="text-[18px] text-on-surface-muted absolute right-2.5 pointer-events-none"
          />
        </label>

        <label className="relative flex items-center min-w-0">
          <span className="sr-only">Sort by</span>
          <Icon
            name="swap_vert"
            className="text-[18px] text-on-surface-muted absolute left-3 pointer-events-none"
          />
          <select
            name="sort"
            defaultValue="recommended"
            className="w-full min-w-0 appearance-none truncate rounded-md pl-9 pr-8 py-2.5 bg-surface border border-outline text-on-surface font-body text-body-md focus:border-primary focus:outline-none cursor-pointer"
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price low to high</option>
            <option value="price-desc">Price high to low</option>
            <option value="title-asc">Title A-Z</option>
          </select>
          <Icon
            name="expand_more"
            className="text-[18px] text-on-surface-muted absolute right-2.5 pointer-events-none"
          />
        </label>
      </div>
    </section>
  );
}
