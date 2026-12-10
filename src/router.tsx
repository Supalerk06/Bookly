import { createBrowserRouter, redirect } from "react-router";
import {
  createBookAction,
  deleteBookAction,
  updateBookAction,
} from "./actions/adminBookActions";
import { cartAction } from "./actions/cartActions";
import { LoadingScreen } from "./components/LoadingScreen";
import { RootLayout } from "./layouts/RootLayout";
import { adminBooksLoader, bookFormLoader } from "./loaders/adminBookLoaders";
import { bookDetailLoader, booksLoader } from "./loaders/bookLoaders";
import { cartLoader } from "./loaders/cartLoaders";
import { AdminBooksPage } from "./pages/admin/AdminBooksPage";
import { BookFormPage } from "./pages/admin/BookFormPage";
import { ErrorPage } from "./pages/ErrorPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { BookDetailPage } from "./pages/user/BookDetailPage";
import { BookListPage } from "./pages/user/BookListPage";
import { CartPage } from "./pages/user/CartPage";

export const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    element: <RootLayout />,
    loader: cartLoader,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <LoadingScreen />,
    children: [
      {
        index: true,
        loader: () => redirect("/books"),
      },
      {
        path: "books",
        element: <BookListPage />,
        loader: booksLoader,
      },
      {
        path: "books/:id",
        element: <BookDetailPage />,
        loader: bookDetailLoader,
      },
      {
        path: "cart",
        element: <CartPage />,
        loader: cartLoader,
        action: cartAction,
      },
      {
        path: "admin",
        children: [
          {
            index: true,
            loader: () => redirect("/admin/books"),
          },
          {
            path: "books",
            element: <AdminBooksPage />,
            loader: adminBooksLoader,
          },
          {
            path: "books/create",
            element: <BookFormPage />,
            loader: bookFormLoader,
            action: createBookAction,
          },
          {
            path: "books/edit/:id",
            element: <BookFormPage />,
            loader: bookFormLoader,
            action: updateBookAction,
          },
          {
            path: "books/:id/delete",
            action: deleteBookAction,
          },
        ],
      },
    ]
  },
  {
    path : "/*",
    element : <NotFoundPage/>
  }
]);
