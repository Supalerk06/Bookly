import { redirect, type ActionFunctionArgs } from "react-router";
import { createOrder } from "../api/orderAPI";
import type { CartItem, OrderItem } from "../types";

export async function checkoutAction({
  request,
}: ActionFunctionArgs): Promise<Response | { error: string }> {
  const formData = await request.formData();
  const rawCart = formData.get("cart");

  if (typeof rawCart !== "string" || !rawCart.trim()) {
    return { error: "Your cart is empty." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawCart);
  } catch {
    return { error: "Invalid cart data." };
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    return { error: "Your cart is empty." };
  }

  const items: OrderItem[] = parsed
    .filter(
      (item): item is CartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as CartItem).bookId === "number" &&
        typeof (item as CartItem).title === "string" &&
        typeof (item as CartItem).price === "number" &&
        typeof (item as CartItem).quantity === "number" &&
        (item as CartItem).quantity > 0,
    )
    .map((item) => ({
      bookId: item.bookId,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
    }));

  if (items.length === 0) {
    return { error: "Your cart is empty." };
  }

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  await createOrder({
    items,
    total,
    createdAt: new Date().toISOString(),
  });

  return redirect("/cart?ordered=1");
}
