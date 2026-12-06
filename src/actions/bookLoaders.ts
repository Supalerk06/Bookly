import type { LoaderFunctionArgs } from "react-router";
import { getBooks } from "../api/bookAPI";
import { getCategories } from "../api/categoryAPI";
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
  book: Book | null;
  category: Category | null;
}> {
  // TODO [A]: fetch book by params.id and matching category
  void params;
  void request;
  return { book: null, category: null };
}
