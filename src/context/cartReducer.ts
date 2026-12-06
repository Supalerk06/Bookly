import type { CartItem } from "../types";

export type CartAction =
  | { type: "ADD"; item: Omit<CartItem, "quantity">; quantity?: number }
  | { type: "REMOVE"; bookId: number }
  | { type: "INCREASE"; bookId: number }
  | { type: "DECREASE"; bookId: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD": {
      const amount = Math.max(1, action.quantity ?? 1);
      const existing = state.find((i) => i.bookId === action.item.bookId);
      if (existing) {
        return state.map((i) =>
          i.bookId === action.item.bookId
            ? { ...i, quantity: i.quantity + amount }
            : i,
        );
      }
      return [...state, { ...action.item, quantity: amount }];
    }
    case "REMOVE":
      return state.filter((i) => i.bookId !== action.bookId);
    case "INCREASE":
      return state.map((i) =>
        i.bookId === action.bookId ? { ...i, quantity: i.quantity + 1 } : i,
      );
    case "DECREASE":
      return state
        .map((i) =>
          i.bookId === action.bookId ? { ...i, quantity: i.quantity - 1 } : i,
        )
        .filter((i) => i.quantity > 0);
    case "CLEAR":
      return [];
    case "HYDRATE":
      return action.items;
    default:
      return state;
  }
}
