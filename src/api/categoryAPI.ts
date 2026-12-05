import type { Category } from "../types";
import { request } from "./client";

export function getCategories(signal?: AbortSignal): Promise<Category[]> {
  return request<Category[]>("/categories", { signal });
}
