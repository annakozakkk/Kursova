import { z } from "zod";

export const createClientFormSchema = () => {
  return z.object({
    id: z.number().optional(),
    fullName: z
      .string()
      .min(2, "ПІБ має містити мінімум 2 символи")
      .max(255, "ПІБ не може перевищувати 255 символів")
      .regex(
        /^[А-ЯІЇЄҐа-яіїєґA-Za-z\s'-]+$/,
        "ПІБ може містити тільки літери, пробіли, дефіси та апострофи"
      ),
    age: z
      .number()
      .min(1, "Вік має бути мінімум 1 рік")
      .max(120, "Вік не може перевищувати 120 років")
      .int("Вік має бути цілим числом"),
    phone: z
      .string()
      .min(10, "Телефон має містити мінімум 10 символів")
      .max(20, "Телефон не може перевищувати 20 символів")
      .regex(
        /^\+?[0-9\s\-()]+$/,
        "Телефон має містити тільки цифри, пробіли, дефіси, дужки або знак +"
      ),
    tariffPlanId: z.union([z.number(), z.null()]),
  });
};

export type ClientFormDataType = z.infer<
  ReturnType<typeof createClientFormSchema>
>;
