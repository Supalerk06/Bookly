import { useRef } from "react";
import { useSearchParams } from "react-router";
import type { Category } from "../types";
import { Icon } from "./Icon";

interface SearchFilterBarProps {
  categories: Category[];
}

export function SearchFilterBar({ categories }: SearchFilterBarProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQ = searchParams.get("q") ?? "";
  const urlCategory = searchParams.get("category") ?? "all";
  const urlSort = searchParams.get("sort") ?? "recommended";
  const searchInputRef = useRef<HTMLInputElement>(null);

  function updateParam(key: string, value: string, defaultValue: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!value || value === defaultValue) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: true },
    );
  }

  function handleClearSearch() {
    updateParam("q", "", "");
    searchInputRef.current?.focus();
  }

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
            ref={searchInputRef}
            name="q"
            type="search"
            value={urlQ}
            onChange={(e) => updateParam("q", e.target.value, "")}
            placeholder="Search by title or author..."
            className="w-full rounded-md pl-10 pr-9 py-2.5 bg-surface border border-outline text-on-surface placeholder:text-on-surface-muted font-body text-body-md focus:border-primary focus:outline-none"
          />
          {urlQ ? (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute right-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full text-on-surface-muted hover:text-on-surface hover:bg-surface-hover transition-colors duration-state-change cursor-pointer"
            >
              <Icon name="close" className="text-[16px]" />
            </button>
          ) : null}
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
            value={urlCategory}
            onChange={(e) => updateParam("category", e.target.value, "all")}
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
            value={urlSort}
            onChange={(e) =>
              updateParam("sort", e.target.value, "recommended")
            }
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
