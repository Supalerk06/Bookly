import type { CartItem } from "../types";

export type CartAction =
  | { type: "ADD"; item: Omit<CartItem, "quantity">; quantity?: number }
  | { type: "REMOVE"; bookId: number }
  | { type: "INCREASE"; bookId: number }
  | { type: "DECREASE"; bookId: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  // TODO [A]: implement cart reducer actions and persist to localStorage["bookly-cart"]
  void action;
  return state;
}
