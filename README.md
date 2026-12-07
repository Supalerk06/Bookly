# Bookly

Bookly is an independent online bookstore SPA built for INT251 (Frontend Development Framework) using React 19, TypeScript (strict), React Router v7 Data mode, Tailwind CSS v4, and `json-server`.

## Setup

```bash
npm install
npm run server   # starts json-server on http://localhost:3001
npm run dev      # starts Vite dev server
```

## Routes

| Path | Element | Loader / Action |
|---|---|---|
| `/` | Redirect to `/books` | `loader` |
| `/books` | `BookListPage` | `booksLoader` |
| `/books/:id` | `BookDetailPage` | `bookDetailLoader` |
| `/cart` | `CartPage` | `checkoutAction` |
| `/admin` | Redirect to `/admin/books` | `loader` |
| `/admin/books` | `AdminBooksPage` | `adminBooksLoader` |
| `/admin/books/create` | `BookFormPage` | `bookFormLoader`, `createBookAction` |
| `/admin/books/edit/:id` | `BookFormPage` | `bookFormLoader`, `updateBookAction` |
| `/admin/books/:id/delete` | — | `deleteBookAction` |
| `*` | `NotFoundPage` | — |

## Folder map

```
src/
  main.tsx               StrictMode > ThemeProvider > CartProvider > RouterProvider
  router.tsx             All routes wired
  index.css              Design tokens and base styles
  types/index.ts         Shared TypeScript types
  utils/                 format.ts, cover.ts, validateBook.ts
  api/                   client.ts, bookAPI.ts, categoryAPI.ts, orderAPI.ts
  routes/                bookLoaders.ts, cartRoutes.ts, adminBookRoutes.ts
  context/               ThemeContext.tsx, CartContext.tsx, cartReducer.ts
  hooks/                 useDebounce.ts
  layouts/               RootLayout.tsx, AdminLayout.tsx
  pages/
    user/                BookListPage, BookDetailPage, CartPage
    admin/               AdminBooksPage, BookFormPage
    ErrorPage.tsx
    NotFoundPage.tsx
  components/            Icon, Button, PageContainer, EmptyState, LoadingScreen,
                         Navbar, Footer, ThemeToggle, BookCard, SearchFilterBar,
                         BookTable, ConfirmModal
```

## Design token cheat sheet

### Semantic colors

- Surfaces: `bg-background`, `bg-surface`, `bg-surface-hover`
- Borders: `border-outline`
- Text: `text-on-surface`, `text-on-surface-muted`
- Primary: `bg-primary`, `text-on-primary`, `border-primary`, `decoration-primary`
- Secondary / chips: `bg-secondary`, `text-on-secondary`, `bg-secondary-container`, `text-on-secondary-container`
- Error / destructive: `bg-error`, `text-on-error`, `bg-error-container`, `text-on-error-container`
- Cover fallback tones: `bg-cover-linen`, `bg-cover-sage`, `bg-cover-clay`, `bg-cover-taupe`, `bg-cover-olive`, `bg-cover-sand`, `bg-cover-terracotta`, `bg-cover-stone`

### Typography, spacing, and radii

- Fonts: `font-display`, `font-headline` (Libre Baskerville); `font-title`, `font-body`, `font-label` (Lato)
- Type scale: `text-display-lg`, `text-display-lg-mobile`, `text-headline-lg`, `text-headline-md`, `text-title-lg`, `text-title-md`, `text-body-lg`, `text-body-md`, `text-label-lg`, `text-label-md`, `text-label-sm`
- Spacing: `gutter-xs` (4px), `gutter-sm` (8px), `gutter-md` (16px), `gutter-lg` (24px), `gutter-xl` (32px), `section` (48px)
- Radii: `rounded-sm` (6px), `rounded-md` (8px), `rounded-lg` (12px), `rounded-full`

### Design HTML translation table

| Design HTML | React code |
|---|---|
| `bg-light-X dark:bg-dark-X` (and `text-`, `border-`, `divide-`, `ring-`, `decoration-`, `placeholder:`, `hover:`, `focus:`) | Single semantic class `bg-X` |
| `bg-light-on-surface/40 dark:bg-dark-background/80` | `bg-on-surface/40 dark:bg-background/80` |
| `rounded` (bare) | `rounded-md` |
| `shadow-md hover:shadow-lg` on cards | Removed (flat, borders only) |
| `<span class="material-symbols-outlined">name</span>` | `<Icon name="name" />` |

## Ownership

### [A] User side

- `src/api/bookAPI.ts`: `getBooks` query param mapping (`q`, `categoryId`, `_sort`, `_order`) and `getBook`
- `src/api/orderAPI.ts`: `createOrder`
- `src/routes/bookLoaders.ts`: `booksLoader` URL query param reading and `bookDetailLoader`
- `src/routes/cartRoutes.ts`: `checkoutAction`
- `src/context/cartReducer.ts` & `src/context/CartContext.tsx`: cart reducer actions and `localStorage["bookly-cart"]` persistence
- `src/hooks/useDebounce.ts`: debounce implementation
- `src/components/BookCard.tsx`: wire "Add to cart" button to `useCart().addItem`
- `src/components/SearchFilterBar.tsx`: sync inputs with URL query params and debounce search
- `src/pages/user/BookDetailPage.tsx`: implement from `stitch_bookly_bookstore_web_app/book_detail/code.html`
- `src/pages/user/CartPage.tsx`: implement from `stitch_bookly_bookstore_web_app/shopping_cart/code.html` (including `CartItemRow`)
- `src/pages/ErrorPage.tsx` & `src/pages/NotFoundPage.tsx`: refine from `error_something_went_wrong/code.html` and `404_page_not_found/code.html`

### [B] Admin side

- [x] `src/api/bookAPI.ts`: `createBook`, `updateBook`, `deleteBook`, `getBookForEdit`
- [x] `src/utils/validateBook.ts`: form validation rules (`validateBook`, `parseBookForm`)
- [x] `src/actions/adminBookRoutes.ts`: `bookFormLoader`, `createBookAction`, `updateBookAction`, `deleteBookAction`
- [x] `src/pages/admin/BookFormPage.tsx`: implement from `stitch_bookly_bookstore_web_app/admin_add_edit_book/code.html` (`FormField`)
