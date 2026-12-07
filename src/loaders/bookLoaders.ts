import { data, type LoaderFunctionArgs } from "react-router";
import { getBook, getBooks } from "../api/bookAPI";
import { getCategories } from "../api/categoryAPI";
import { HttpError } from "../api/client";
import type { Book, Category } from "../types";

export async function booksLoader({
  request,
}: LoaderFunctionArgs): Promise<{ books: Book[]; categories: Category[] }> {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || undefined;
  const categoryParam = searchParams.get("category");
  const parsedCategory =
    categoryParam && categoryParam !== "all" ? Number(categoryParam) : undefined;
  const categoryId =
    parsedCategory !== undefined &&
    Number.isInteger(parsedCategory) &&
    parsedCategory > 0
      ? parsedCategory
      : undefined;
  const sortParam = searchParams.get("sort");
  const sort =
    sortParam && sortParam !== "recommended" ? sortParam : undefined;

  const [books, categories] = await Promise.all([
    getBooks({ q, categoryId, sort }, request.signal),
    getCategories(request.signal),
  ]);
  return { books, categories };
}

export async function bookDetailLoader({
  params,
  request,
}: LoaderFunctionArgs): Promise<{
  book: Book;
  category: Category | null;
}> {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw data("Book not found", { status: 404 });
  }

  try {
    const [book, categories] = await Promise.all([
      getBook(id, request.signal),
      getCategories(request.signal),
    ]);

    if (!book) {
      throw data("Book not found", { status: 404 });
    }

    const category =
      categories.find((item) => item.id === book.categoryId) ?? null;

    return { book, category };
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw data("Book not found", { status: 404 });
    }
    throw err;
  }
}
