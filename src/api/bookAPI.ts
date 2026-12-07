import type { Book, BookInput, BookQueryParams } from "../types";
import { request } from "./client";

// ===== [A] READ =====

const SORT_OPTIONS: Record<string, { sort: string; order: string }> = {
  "price-asc": { sort: "price", order: "asc" },
  "price-desc": { sort: "price", order: "desc" },
  "title-asc": { sort: "title", order: "asc" },
};

export function getBooks(
  params?: BookQueryParams,
  signal?: AbortSignal,
): Promise<Book[]> {
  const searchParams = new URLSearchParams();

  if (params?.q?.trim()) {
    searchParams.set("q", params.q.trim());
  }
  if (params?.categoryId !== undefined && Number.isFinite(params.categoryId)) {
    searchParams.set("categoryId", String(params.categoryId));
  }
  if (params?.sort && SORT_OPTIONS[params.sort]) {
    const { sort, order } = SORT_OPTIONS[params.sort];
    searchParams.set("_sort", sort);
    searchParams.set("_order", order);
  }

  const query = searchParams.toString();
  return request<Book[]>(query ? `/books?${query}` : "/books", { signal });
}

export function getBook(
  id: number,
  signal?: AbortSignal,
): Promise<Book | null> {
  return request<Book>(`/books/${id}`, { signal });
}

// ===== [B] WRITE =====

// TODO: merge with getBook after both branches are merged
export function getBookForEdit(
  id: number,
  signal?: AbortSignal,
): Promise<Book> {
  return request<Book>(`/books/${id}`, { signal });
}

export function createBook(input: BookInput): Promise<Book> {
  return request<Book>("/books", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateBook(id: number, input: BookInput): Promise<Book> {
  return request<Book>(`/books/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export function deleteBook(id: number): Promise<void> {
  return request<void>(`/books/${id}`, {
    method: "DELETE",
  });
}
