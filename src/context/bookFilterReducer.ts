export interface BookFilterState {
  searchQuery: string;
  categoryId: number | null; // null for All
}

export type BookFilterAction =
  | { type: "SET_SEARCH"; searchQuery: string }
  | { type: "SET_CATEGORY"; categoryId: number | null }
  | { type: "NO_FILTER" };

export const initialBookFilterState: BookFilterState = {
  searchQuery: "",
  categoryId: null,
};

export function bookFilterReducer(
  state: BookFilterState,
  action: BookFilterAction,
): BookFilterState {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, searchQuery: action.searchQuery };
    case "SET_CATEGORY":
      return { ...state, categoryId: action.categoryId };
    case "NO_FILTER":
      return initialBookFilterState;
    default:
      return state;
  }
}
