import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  bookFilterReducer,
  initialBookFilterState,
  type BookFilterAction,
  type BookFilterState,
} from "./bookFilterReducer";

const BookFilterContext = createContext<BookFilterState | null>(null);
const BookFilterDispatchContext =
  createContext<Dispatch<BookFilterAction> | null>(null);

export function BookFilterProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookFilterReducer, initialBookFilterState);

  return (
    <BookFilterContext.Provider value={state}>
      <BookFilterDispatchContext.Provider value={dispatch}>
        {children}
      </BookFilterDispatchContext.Provider>
    </BookFilterContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBookFilter(): BookFilterState {
  const ctx = useContext(BookFilterContext);
  if (!ctx) {
    throw new Error("useBookFilter must be used within a BookFilterProvider");
  }
  return ctx;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBookFilterDispatch(): Dispatch<BookFilterAction> {
  const ctx = useContext(BookFilterDispatchContext);
  if (!ctx) {
    throw new Error(
      "useBookFilterDispatch must be used within a BookFilterProvider",
    );
  }
  return ctx;
}
