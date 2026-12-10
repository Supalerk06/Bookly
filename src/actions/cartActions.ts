import { redirect, type ActionFunctionArgs } from "react-router";
import {
  addCartItem,
  clearCartItems,
  deleteCartItem,
  getCartItems,
  updateCartItemQuantity,
} from "../api/cartAPI";
import { createOrder } from "../api/orderAPI";
import type { OrderItem } from "../types";

export async function cartAction({
  request,
}: ActionFunctionArgs): Promise<Response | { error: string }> {
  const formData = await request.formData();
  const intent = String(formData.get("intent") ?? "checkout");

  if (intent === "add") {
    const bookId = Number(formData.get("bookId"));
    const title = String(formData.get("title") ?? "");
    const price = Number(formData.get("price"));
    const imageUrl = String(formData.get("imageUrl") ?? "");
    const quantity = Math.max(1, Number(formData.get("quantity") ?? 1) || 1);
    const redirectTo = String(formData.get("redirectTo") ?? "/books");

    if (!Number.isInteger(bookId) || bookId <= 0 || !title || !Number.isFinite(price)) {
      return { error: "Invalid book data." };
    }

    const existingItems = await getCartItems();
    const existing = existingItems.find((item) => item.bookId === bookId);

    if (existing) {
      await updateCartItemQuantity(existing.id, existing.quantity + quantity);
    } else {
      await addCartItem({ bookId, title, price, imageUrl, quantity });
    }

    return redirect(redirectTo.startsWith("/") ? redirectTo : "/books");
  }

  if (intent === "increase") {
    const id = Number(formData.get("id"));
    const quantity = Number(formData.get("quantity"));
    if (Number.isInteger(id) && Number.isFinite(quantity)) {
      await updateCartItemQuantity(id, quantity + 1);
    }
    return redirect("/cart");
  }

  if (intent === "decrease") {
    const id = Number(formData.get("id"));
    const quantity = Number(formData.get("quantity"));
    if (Number.isInteger(id) && Number.isFinite(quantity)) {
      if (quantity <= 1) {
        await deleteCartItem(id);
      } else {
        await updateCartItemQuantity(id, quantity - 1);
      }
    }
    return redirect("/cart");
  }

  if (intent === "remove") {
    const id = Number(formData.get("id"));
    if (Number.isInteger(id)) {
      await deleteCartItem(id);
    }
    return redirect("/cart");
  }

  if (intent === "clear") {
    const cartItems = await getCartItems();
    await clearCartItems(cartItems);
    return redirect("/cart");
  }

  // Default: checkout
  const cartItems = await getCartItems();
  if (cartItems.length === 0) {
    return { error: "Your cart is empty." };
  }

  const items: OrderItem[] = cartItems.map((item) => ({
    bookId: item.bookId,
    title: item.title,
    price: item.price,
    quantity: item.quantity,
  }));

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  await createOrder({
    items,
    total,
    createdAt: new Date().toISOString(),
  });

  await clearCartItems(cartItems);
  return redirect("/cart?ordered=1");
}
