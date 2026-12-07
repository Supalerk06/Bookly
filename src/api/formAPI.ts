export type ActionErrors<T> = {
  [K in keyof T]?: string;
};

export interface ActionData<T> {
  errors: ActionErrors<T>;
}

export interface FormDataResult<T> {
  data: T;
  errors: ActionErrors<T>;
}

type FieldType = "string" | "number" | "boolean";

export function formDataToObject<T>(
  formData: FormData,
  fields: Record<keyof T, FieldType>,
): FormDataResult<T> {
  const result: Record<string, unknown> = {};
  const errors: ActionErrors<T> = {};

  for (const key in fields) {
    const value = formData.get(key);
    const type = fields[key];

    switch (type) {
      case "string":
        result[key] = String(value ?? "").trim();
        if (!result[key]) errors[key] = `${key} is required.`;
        break;

      case "number": {
        const valueText = String(value ?? "").trim();
        result[key] = Number(valueText);
        if (!valueText || Number.isNaN(result[key]) || Number(result[key]) < 0) {
          errors[key] = `${key} is required and must be greater than or equal to 0.`;
        }
        break;
      }

      case "boolean":
        result[key] = value === "true" || value === "on";
        break;
    }
  }

  return { data: result as T, errors };
}
