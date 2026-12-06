import type { BookFormErrors, BookInput } from "../types";

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateBook(input: BookInput): BookFormErrors {
  const errors: BookFormErrors = {};

  if (!input.title.trim()) {
    errors.title = "Title is required";
  }

  if (!input.author.trim()) {
    errors.author = "Author is required";
  }

  if (!Number.isInteger(input.categoryId) || input.categoryId <= 0) {
    errors.categoryId = "Choose a category";
  }

  if (!Number.isFinite(input.price) || input.price <= 0) {
    errors.price = "Price must be greater than 0";
  }

  const trimmedImageUrl = input.imageUrl.trim();
  if (trimmedImageUrl.length > 0 && !isValidHttpUrl(trimmedImageUrl)) {
    errors.imageUrl = "Enter a valid image URL (https://...)";
  }

  if (!input.description.trim()) {
    errors.description = "Description is required";
  }

  return errors;
}

function getTrimmedString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function parseBookForm(formData: FormData): BookInput {
  const priceRaw = getTrimmedString(formData, "price");
  const categoryRaw = getTrimmedString(formData, "categoryId");

  return {
    title: getTrimmedString(formData, "title"),
    author: getTrimmedString(formData, "author"),
    categoryId: categoryRaw === "" ? 0 : Number(categoryRaw),
    price: priceRaw === "" ? 0 : Number(priceRaw),
    imageUrl: getTrimmedString(formData, "imageUrl"),
    description: getTrimmedString(formData, "description"),
  };
}
