import { useActionData, useLoaderData, useParams } from "react-router";
import { PageContainer } from "../../components/PageContainer";
import type {
  bookFormLoader,
  createBookAction,
  updateBookAction,
} from "../../actions/adminBookRoutes";

// TODO [B]: build from stitch_bookly_bookstore_web_app/admin_add_edit_book/code.html
export function BookFormPage() {
  const { id } = useParams();
  const { book } = useLoaderData<typeof bookFormLoader>();
  const actionData = useActionData<
    typeof createBookAction | typeof updateBookAction
  >();
  void actionData;
  const isEdit = Boolean(id || book);

  return (
    <PageContainer>
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
          {isEdit ? "Edit book" : "Add book"}
        </h1>
        <p className="font-body text-body-md text-on-surface-muted">
          Work in progress
        </p>
      </section>
    </PageContainer>
  );
}
