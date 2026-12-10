export interface Category {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: number;
}

export type BookInput = Omit<Book, "id">;

export interface CartItem {
  bookId: number;
  title: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export interface CartRecord extends CartItem {
  id: number;
}

export type BookFormErrors = Partial<Record<keyof BookInput, string>>;

export interface BookActionData {
  errors: BookFormErrors;
}

export interface BookQueryParams {
  q?: string;
  categoryId?: number;
  sort?: string;
}
