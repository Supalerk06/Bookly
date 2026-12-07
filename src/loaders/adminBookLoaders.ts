import { data, type LoaderFunctionArgs } from "react-router";
import { getBookForEdit, getBooks } from "../api/bookAPI";
import { getCategories } from "../api/categoryAPI";
import { HttpError } from "../api/client";
import type { Book, Category } from "../types";

export async function adminBooksLoader({
  request,
}: LoaderFunctionArgs): Promise<{ books: Book[]; categories: Category[] }> {
  const [books, categories] = await Promise.all([
    getBooks(undefined, request.signal),
    getCategories(request.signal),
  ]);
  return { books, categories };
}

export async function bookFormLoader({
  params,
  request,
}: LoaderFunctionArgs): Promise<{ book: Book | null; categories: Category[] }> {
  if (params.id !== undefined) {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw data("Book not found", { status: 404 });
    }

    try {
      const [book, categories] = await Promise.all([
        getBookForEdit(id, request.signal),
        getCategories(request.signal),
      ]);
      return { book, categories };
    } catch (err) {
      if (err instanceof HttpError && err.status === 404) {
        throw data("Book not found", { status: 404 });
      }
      throw err;
    }
  }

  const categories = await getCategories(request.signal);
  return { book: null, categories };
}
