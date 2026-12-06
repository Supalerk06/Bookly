import { useEffect, useRef, useState, type FormEvent } from "react";
import { Form, Link, useActionData, useLoaderData, useNavigation } from "react-router";
import type {
  bookFormLoader,
  createBookAction,
  updateBookAction,
} from "../../actions/adminBookRoutes";
import { Button, buttonClasses } from "../../components/Button";
import { FormField } from "../../components/FormField";
import { Icon } from "../../components/Icon";
import type { BookInput } from "../../types";
import { getCoverTone } from "../../utils/cover";
import { validateBook } from "../../utils/validateBook";

const FIELD_ORDER: ReadonlyArray<keyof BookInput> = [
  "title",
  "author",
  "categoryId",
  "price",
  "imageUrl",
  "description",
];

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function BookFormPage() {
  const { book, categories } = useLoaderData<typeof bookFormLoader>();
  const actionData = useActionData<
    typeof createBookAction | typeof updateBookAction
  >();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const isEditing = book != null;

  const fieldRefs = useRef<Partial<Record<keyof BookInput, FieldElement | null>>>(
    {},
  );

  const [title, setTitle] = useState(book?.title ?? "");
  const [author, setAuthor] = useState(book?.author ?? "");
  const [categoryId, setCategoryId] = useState(
    book ? String(book.categoryId) : "",
  );
  const [price, setPrice] = useState(book ? String(book.price) : "");
  const [imageUrl, setImageUrl] = useState(book?.imageUrl ?? "");
  const [description, setDescription] = useState(book?.description ?? "");
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const [touched, setTouched] = useState<
    Partial<Record<keyof BookInput, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const currentInput: BookInput = {
    title: title.trim(),
    author: author.trim(),
    categoryId: categoryId === "" ? 0 : Number(categoryId),
    price: price.trim() === "" ? 0 : Number(price),
    imageUrl: imageUrl.trim(),
    description: description.trim(),
  };

  const clientErrors = validateBook(currentInput);

  function markTouched(field: keyof BookInput) {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }

  function getFieldError(field: keyof BookInput): string | undefined {
    if (submitted || touched[field]) {
      return clientErrors[field];
    }
    return actionData?.errors?.[field];
  }

  function focusFirstInvalid(errors: Partial<Record<keyof BookInput, string>>) {
    const firstInvalid = FIELD_ORDER.find((field) => Boolean(errors[field]));
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
    }
  }

  useEffect(() => {
    if (actionData?.errors) {
      focusFirstInvalid(actionData.errors);
    }
  }, [actionData]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    setSubmitted(true);
    if (Object.keys(clientErrors).length > 0) {
      event.preventDefault();
      focusFirstInvalid(clientErrors);
    }
  }

  const trimmedImageUrl = imageUrl.trim();
  const showPreviewImage =
    trimmedImageUrl.length > 0 && failedImageUrl !== trimmedImageUrl;

  const selectedCategoryName =
    categories.find((category) => String(category.id) === categoryId)?.name ??
    "Category";

  return (
    <div className="flex-1 max-w-5xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl sm:py-section flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          {isEditing ? "Edit book" : "Add book"}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Enter book details and preview the cover before saving to the catalog.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <Form
          method="post"
          key={book?.id ?? "new"}
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-8 w-full max-w-[640px] bg-surface border border-outline rounded-lg p-6 flex flex-col gap-5"
        >
          <FormField label="Title" error={getFieldError("title")}>
            {(props) => (
              <input
                {...props}
                ref={(el) => {
                  fieldRefs.current.title = el;
                }}
                type="text"
                name="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={() => markTouched("title")}
                placeholder="e.g. The Hobbit"
              />
            )}
          </FormField>

          <FormField label="Author" error={getFieldError("author")}>
            {(props) => (
              <input
                {...props}
                ref={(el) => {
                  fieldRefs.current.author = el;
                }}
                type="text"
                name="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                onBlur={() => markTouched("author")}
                placeholder="e.g. J.R.R. Tolkien"
              />
            )}
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <FormField label="Category" error={getFieldError("categoryId")}>
              {({ className, ...props }) => (
                <div className="relative flex items-center">
                  <select
                    {...props}
                    ref={(el) => {
                      fieldRefs.current.categoryId = el;
                    }}
                    name="categoryId"
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    onBlur={() => markTouched("categoryId")}
                    className={`${className} appearance-none pr-9 cursor-pointer`}
                  >
                    <option value="">Choose a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={String(category.id)}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="expand_more"
                    className="text-[18px] text-on-surface-muted absolute right-3 pointer-events-none"
                  />
                </div>
              )}
            </FormField>

            <FormField label="Price (฿)" error={getFieldError("price")}>
              {({ className, ...props }) => (
                <input
                  {...props}
                  ref={(el) => {
                    fieldRefs.current.price = el;
                  }}
                  type="number"
                  name="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  onBlur={() => markTouched("price")}
                  placeholder="e.g. 320"
                  className={`${className} tabular-nums`}
                />
              )}
            </FormField>
          </div>

          <FormField label="Cover image URL" error={getFieldError("imageUrl")}>
            {(props) => (
              <input
                {...props}
                ref={(el) => {
                  fieldRefs.current.imageUrl = el;
                }}
                type="url"
                name="imageUrl"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                onBlur={() => markTouched("imageUrl")}
                placeholder="https://..."
              />
            )}
          </FormField>

          <FormField label="Description" error={getFieldError("description")}>
            {(props) => (
              <textarea
                {...props}
                ref={(el) => {
                  fieldRefs.current.description = el;
                }}
                rows={4}
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() => markTouched("description")}
                placeholder="Write a short summary for readers..."
              />
            )}
          </FormField>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-outline">
            <Link
              to="/admin/books"
              className={buttonClasses(
                "ghost",
                "md",
                "text-on-surface-muted hover:text-on-surface",
              )}
            >
              Cancel
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={isSubmitting}
              className="px-5"
            >
              {isSubmitting ? "Saving..." : "Save book"}
            </Button>
          </div>
        </Form>

        <aside className="lg:col-span-4 bg-surface border border-outline rounded-lg p-5 flex flex-col gap-4">
          <span className="font-label text-label-md text-on-surface-muted">
            Cover preview
          </span>
          <div
            className={`aspect-[2/3] w-full max-w-[240px] mx-auto rounded-md ${getCoverTone(book?.id ?? 0)} border border-outline p-5 flex flex-col justify-between relative overflow-hidden`}
          >
            {showPreviewImage ? (
              <img
                src={trimmedImageUrl}
                alt={title.trim() || "Book cover preview"}
                onError={() => setFailedImageUrl(trimmedImageUrl)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <>
                <span className="font-label text-label-sm text-cover-muted">
                  {selectedCategoryName}
                </span>
                <div className="flex flex-col gap-1 border-l-2 border-cover-ink/20 pl-3">
                  <span className="font-headline text-title-lg text-cover-ink leading-snug">
                    {title.trim() || "Untitled book"}
                  </span>
                  <span className="font-body text-label-sm text-cover-muted">
                    {author.trim() || "Author name"}
                  </span>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
