import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { BookFilterProvider } from "./context/BookFilterContext";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";
import { router } from "./router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <BookFilterProvider>
        <RouterProvider router={router} />
      </BookFilterProvider>
    </ThemeProvider>
  </StrictMode>,
);
