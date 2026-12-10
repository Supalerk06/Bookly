import type { LoaderFunctionArgs } from "react-router";
import { getCartItems } from "../api/cartAPI";
import type { CartRecord } from "../types";

export async function cartLoader({
  request,
}: LoaderFunctionArgs): Promise<{ items: CartRecord[] }> {
  const items = await getCartItems(request.signal);
  return { items };
}
