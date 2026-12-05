import { createBrowserRouter, redirect } from "react-router";
import { LoadingScreen } from "./components/LoadingScreen";
import { AdminLayout } from "./layouts/AdminLayout";
import { RootLayout } from "./layouts/RootLayout";
import { AdminBooksPage } from "./pages/admin/AdminBooksPage";
import { BookFormPage } from "./pages/admin/BookFormPage";
import { ErrorPage } from "./pages/ErrorPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { BookDetailPage } from "./pages/user/BookDetailPage";
import { BookListPage } from "./pages/user/BookListPage";
import { CartPage } from "./pages/user/CartPage";
import {
  adminBooksLoader,
  bookFormLoader,
  createBookAction,
  deleteBookAction,
  updateBookAction,
} from "./actions/adminBookRoutes";
import { bookDetailLoader, booksLoader } from "./actions/bookLoaders";
import { checkoutAction } from "./actions/cartRoutes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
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
        action: checkoutAction,
      },
      {
        path: "admin",
        element: <AdminLayout />,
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
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
