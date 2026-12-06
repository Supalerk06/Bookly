import type { Order, OrderInput } from "../types";
import { request } from "./client";

export function createOrder(input: OrderInput): Promise<Order> {
  return request<Order>("/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
