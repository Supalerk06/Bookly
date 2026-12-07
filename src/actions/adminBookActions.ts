import { data, redirect, type ActionFunctionArgs } from "react-router";
import { createBook, deleteBook, updateBook } from "../api/bookAPI";
import {
  formDataToObject,
  type ActionErrors,
} from "../api/formAPI";
import type { BookInput } from "../types";

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function readBookForm(formData: FormData): {
  book?: BookInput;
  errors?: ActionErrors<BookInput>;
} {
  const { data: parsed } = formDataToObject<BookInput>(formData, {
    title: "string",
    author: "string",
    categoryId: "number",
    price: "number",
    imageUrl: "string",
    description: "string",
  });

  const errors: ActionErrors<BookInput> = {};

  if (!parsed.title) errors.title = "Title is required";
  if (!parsed.author) errors.author = "Author is required";
  if (!Number.isInteger(parsed.categoryId) || parsed.categoryId <= 0) {
    errors.categoryId = "Choose a category";
  }
  if (!Number.isFinite(parsed.price) || parsed.price <= 0) {
    errors.price = "Price must be greater than 0";
  }
  if (parsed.imageUrl.length > 0 && !isValidHttpUrl(parsed.imageUrl)) {
    errors.imageUrl = "Enter a valid image URL (https://...)";
  }
  if (!parsed.description) errors.description = "Description is required";

  if (Object.keys(errors).length > 0) return { errors };
  return { book: parsed };
}

export async function createBookAction({
  request,
}: ActionFunctionArgs) {
  const { book, errors } = readBookForm(await request.formData());
  if (!book) return data({ errors: errors ?? {} }, { status: 400 });

  await createBook(book);
  return redirect("/admin/books?saved=created");
}

export async function updateBookAction({
  params,
  request,
}: ActionFunctionArgs) {
  const id = Number(params.id);
  if (!params.id || !Number.isInteger(id) || id <= 0) {
    throw data("Missing id", { status: 400 });
  }

  const { book, errors } = readBookForm(await request.formData());
  if (!book) return data({ errors: errors ?? {} }, { status: 400 });

  await updateBook(id, book);
  return redirect("/admin/books?saved=updated");
}

export async function deleteBookAction({
  params,
}: ActionFunctionArgs): Promise<Response> {
  const id = Number(params.id);
  if (!params.id || !Number.isInteger(id) || id <= 0) {
    throw data("Missing id", { status: 400 });
  }

  await deleteBook(id);
  return redirect("/admin/books?saved=deleted");
}
