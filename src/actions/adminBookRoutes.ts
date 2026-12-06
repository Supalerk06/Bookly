import {
  data,
  redirect,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router";
import { createBook, deleteBook, getBooks } from "../api/bookAPI";
import { getCategories } from "../api/categoryAPI";
import type { Book, BookActionData, Category } from "../types";
import { parseBookForm, validateBook } from "../utils/validateBook";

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
  // TODO [B]: when params.id is present, load the book for edit mode
  void params;
  const categories = await getCategories(request.signal);
  return { book: null, categories };
}

export async function createBookAction({
  request,
}: ActionFunctionArgs): Promise<ReturnType<typeof data<BookActionData>> | Response> {
  const input = parseBookForm(await request.formData());
  const errors = validateBook(input);

  if (Object.keys(errors).length > 0) {
    return data({ errors }, { status: 400 });
  }

  await createBook(input);
  return redirect("/admin/books?saved=created");
}

export async function updateBookAction({
  params,
  request,
}: ActionFunctionArgs): Promise<BookActionData | Response> {
  // TODO [B]: parse FormData, validate with validateBook, call updateBook, redirect("/admin/books")
  void params;
  void request;
  return { errors: {} };
}

export async function deleteBookAction({
  params,
}: ActionFunctionArgs): Promise<Response> {
  const id = Number(params.id);
  if (!params.id || !Number.isInteger(id) || id <= 0) {
    throw new Response("Invalid book ID", {
      status: 400,
      statusText: "Invalid book ID",
    });
  }

  await deleteBook(id);
  return redirect("/admin/books");
}
