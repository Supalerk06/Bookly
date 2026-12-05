import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { CartItem } from "../types";
import { cartReducer } from "./cartReducer";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (bookId: number) => void;
  increase: (bookId: number) => void;
  decrease: (bookId: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  // TODO [A]: hydrate initial cart from and persist updates to localStorage["bookly-cart"]
  const [items, dispatch] = useReducer(cartReducer, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      dispatch({ type: "ADD", item, quantity });
    },
    [],
  );

  const removeItem = useCallback((bookId: number) => {
    dispatch({ type: "REMOVE", bookId });
  }, []);

  const increase = useCallback((bookId: number) => {
    dispatch({ type: "INCREASE", bookId });
  }, []);

  const decrease = useCallback((bookId: number) => {
    dispatch({ type: "DECREASE", bookId });
  }, []);

  const clear = useCallback(() => {
    dispatch({ type: "CLEAR" });
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        addItem,
        removeItem,
        increase,
        decrease,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
