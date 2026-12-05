import {
  redirect,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router";
import { deleteBook, getBooks } from "../api/bookAPI";
import { getCategories } from "../api/categoryAPI";
import type { Book, BookActionData, Category } from "../types";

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
  // TODO [B]: load categories and, when params.id is present, load the book for edit mode
  void params;
  void request;
  return { book: null, categories: [] };
}

export async function createBookAction({
  request,
}: ActionFunctionArgs): Promise<BookActionData | Response> {
  // TODO [B]: parse FormData, validate with validateBook, call createBook, redirect("/admin/books")
  void request;
  return { errors: {} };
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
