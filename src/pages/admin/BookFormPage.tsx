import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router";
import type {
  createBookAction,
  updateBookAction,
} from "../../actions/adminBookActions";
import { Button, buttonClasses } from "../../components/Button";
import { FormField } from "../../components/FormField";
import { Icon } from "../../components/Icon";
import type { bookFormLoader } from "../../loaders/adminBookLoaders";

export function BookFormPage() {
  const { book, categories } = useLoaderData<typeof bookFormLoader>();
  const actionData = useActionData<
    typeof createBookAction | typeof updateBookAction
  >();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const isEditing = book != null;
  const errors = actionData?.errors;

  return (
    <div className="flex-1 max-w-2xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl sm:py-section flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          {isEditing ? "Edit book" : "Add book"}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Enter book details before saving to the catalog.
        </p>
      </div>

      <Form
        method="post"
        key={book?.id ?? "new"}
        noValidate
        className="w-full bg-surface border border-outline rounded-lg p-6 flex flex-col gap-5"
      >
          <FormField label="Title" required error={errors?.title}>
            {(props) => (
              <input
                {...props}
                type="text"
                name="title"
                defaultValue={book?.title ?? ""}
                placeholder="e.g. The Hobbit"
              />
            )}
          </FormField>

          <FormField label="Author" required error={errors?.author}>
            {(props) => (
              <input
                {...props}
                type="text"
                name="author"
                defaultValue={book?.author ?? ""}
                placeholder="e.g. J.R.R. Tolkien"
              />
            )}
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <FormField label="Category" required error={errors?.categoryId}>
              {({ className, ...props }) => (
                <div className="relative flex items-center">
                  <select
                    {...props}
                    name="categoryId"
                    defaultValue={book ? String(book.categoryId) : ""}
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

            <FormField label="Price (฿)" required error={errors?.price}>
              {({ className, ...props }) => (
                <input
                  {...props}
                  type="number"
                  name="price"
                  defaultValue={book ? String(book.price) : ""}
                  placeholder="e.g. 320"
                  className={`${className} tabular-nums`}
                />
              )}
            </FormField>
          </div>

          <FormField label="Cover image URL" error={errors?.imageUrl}>
            {(props) => (
              <input
                {...props}
                type="url"
                name="imageUrl"
                defaultValue={book?.imageUrl ?? ""}
                placeholder="https://..."
              />
            )}
          </FormField>

          <FormField label="Description" required error={errors?.description}>
            {(props) => (
              <textarea
                {...props}
                rows={4}
                name="description"
                defaultValue={book?.description ?? ""}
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
    </div>
  );
}
