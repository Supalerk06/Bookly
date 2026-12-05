import type { Order, OrderInput } from "../types";

export async function createOrder(input: OrderInput): Promise<Order> {
  // TODO [A]: create order via POST /orders
  void input;
  throw new Error("createOrder not implemented");
}
