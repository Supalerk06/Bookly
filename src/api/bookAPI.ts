import type { Book, BookInput, BookQueryParams } from "../types";
import { request } from "./client";

// ===== [A] READ =====

export function getBooks(
  _params?: BookQueryParams,
  signal?: AbortSignal,
): Promise<Book[]> {
  // TODO [A]: map q, categoryId, _sort, _order to query string
  return request<Book[]>("/books", { signal });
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
