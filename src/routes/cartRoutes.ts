import { redirect, type ActionFunctionArgs } from "react-router";

export async function checkoutAction({
  request,
}: ActionFunctionArgs): Promise<Response | { error: string }> {
  // TODO [A]: parse cart items from FormData, call createOrder, and redirect or return status
  void request;
  return redirect("/cart");
}
