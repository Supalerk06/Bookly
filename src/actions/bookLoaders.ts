import type { LoaderFunctionArgs } from "react-router";
import { getBooks } from "../api/bookAPI";
import { getCategories } from "../api/categoryAPI";
import type { Book, Category } from "../types";

export async function booksLoader({
  request,
}: LoaderFunctionArgs): Promise<{ books: Book[]; categories: Category[] }> {
  // TODO [A]: read ?q=&category=&sort= from new URL(request.url).searchParams
  const [books, categories] = await Promise.all([
    getBooks(undefined, request.signal),
    getCategories(request.signal),
  ]);
  return { books, categories };
}

export async function bookDetailLoader({
  params,
  request,
}: LoaderFunctionArgs): Promise<{
  book: Book | null;
  category: Category | null;
}> {
  // TODO [A]: fetch book by params.id and matching category
  void params;
  void request;
  return { book: null, category: null };
}
