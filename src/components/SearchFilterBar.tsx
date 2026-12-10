import { useState, type FormEvent } from "react";
import {
  useBookFilter,
  useBookFilterDispatch,
} from "../context/BookFilterContext";
import type { Category } from "../types";
import { Button } from "./Button";
import { Icon } from "./Icon";

interface SearchFilterBarProps {
  categories: Category[];
}

export function SearchFilterBar({ categories }: SearchFilterBarProps) {
  const { searchQuery, categoryId } = useBookFilter();
  const dispatch = useBookFilterDispatch();
  const [inputText, setInputText] = useState(searchQuery);

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    dispatch({ type: "SET_SEARCH", searchQuery: inputText });
  }

  function handleReset() {
    setInputText("");
    dispatch({ type: "NO_FILTER" });
  }

  const hasActiveFilter =
    searchQuery.trim() !== "" || categoryId !== null || inputText !== "";

  return (
    <section
      aria-label="Filter books"
      className="flex flex-col gap-gutter-md"
    >
      <form
        onSubmit={handleSearchSubmit}
        className="flex flex-col sm:flex-row gap-gutter-sm items-stretch sm:items-center"
      >
        <label className="relative flex items-center flex-1">
          <span className="sr-only">Search books by title or author</span>
          <Icon
            name="search"
            className="text-[20px] text-on-surface-muted absolute left-3.5 pointer-events-none"
          />
          <input
            name="q"
            type="search"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Search by title or author..."
            className="w-full rounded-md pl-10 pr-3.5 py-2.5 bg-surface border border-outline text-on-surface placeholder:text-on-surface-muted font-body text-body-md focus:border-primary focus:outline-none"
          />
        </label>

        <div className="flex items-center gap-gutter-sm">
          <Button type="submit" variant="primary" className="py-2.5 px-5">
            <Icon name="search" className="text-[18px]" />
            <span>Search</span>
          </Button>
          {hasActiveFilter ? (
            <Button
              type="button"
              variant="secondary"
              onClick={handleReset}
              className="py-2.5 px-4"
            >
              Reset
            </Button>
          ) : null}
        </div>
      </form>

      <div
        role="group"
        aria-label="Filter by category"
        className="flex flex-wrap items-center gap-gutter-sm"
      >
        <button
          type="button"
          onClick={() => dispatch({ type: "SET_CATEGORY", categoryId: null })}
          className={`px-3.5 py-1.5 rounded-full border font-label text-label-md transition-colors duration-state-change cursor-pointer ${
            categoryId === null
              ? "bg-primary text-on-primary border-primary"
              : "bg-surface text-on-surface-muted border-outline hover:bg-surface-hover hover:text-on-surface"
          }`}
        >
          All
        </button>
        {categories.map((category) => {
          const isActive = categoryId === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() =>
                dispatch({ type: "SET_CATEGORY", categoryId: category.id })
              }
              className={`px-3.5 py-1.5 rounded-full border font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                isActive
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-surface text-on-surface-muted border-outline hover:bg-surface-hover hover:text-on-surface"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
