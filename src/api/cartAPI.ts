import type { CartItem, CartRecord } from "../types";
import { request } from "./client";

export function getCartItems(signal?: AbortSignal): Promise<CartRecord[]> {
  return request<CartRecord[]>("/cart", { signal });
}

export function addCartItem(item: CartItem): Promise<CartRecord> {
  return request<CartRecord>("/cart", {
    method: "POST",
    body: JSON.stringify(item),
  });
}

export function updateCartItemQuantity(
  id: number,
  quantity: number,
): Promise<CartRecord> {
  return request<CartRecord>(`/cart/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export function deleteCartItem(id: number): Promise<void> {
  return request<void>(`/cart/${id}`, {
    method: "DELETE",
  });
}

export async function clearCartItems(items: CartRecord[]): Promise<void> {
  for (const item of items) {
    await deleteCartItem(item.id);
  }
}
