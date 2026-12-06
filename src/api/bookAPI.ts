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

export async function getBook(
  id: number,
  signal?: AbortSignal,
): Promise<Book | null> {
  // TODO [A]: fetch single book from GET /books/:id
  void id;
  void signal;
  return null;
}

// ===== [B] WRITE =====

export async function createBook(input: BookInput): Promise<Book> {
  // TODO [B]: create book via POST /books
  void input;
  throw new Error("createBook not implemented");
}

export async function updateBook(id: number, input: BookInput): Promise<Book> {
  // TODO [B]: update book via PUT /books/:id
  void id;
  void input;
  throw new Error("updateBook not implemented");
}

export async function deleteBook(id: number): Promise<void> {
  // TODO [B]: delete book via DELETE /books/:id
  void id;
}
