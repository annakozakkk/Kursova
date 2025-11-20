import { z } from "zod";

export const createTrainerFormSchema = () => {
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
    specialization: z
      .string()
      .min(2, "Спеціалізація має містити мінімум 2 символи")
      .max(255, "Спеціалізація не може перевищувати 255 символів"),
    phone: z
      .string()
      .min(10, "Телефон має містити мінімум 10 символів")
      .max(20, "Телефон не може перевищувати 20 символів")
      .regex(
        /^\+?[0-9\s\-()]+$/,
        "Телефон має містити тільки цифри, пробіли, дефіси, дужки або знак +"
      )
      .optional()
      .or(z.literal("")),
    email: z
      .string()
      .email("Невірний формат email")
      .optional()
      .or(z.literal("")),
  });
};

export type TrainerFormDataType = z.infer<
  ReturnType<typeof createTrainerFormSchema>
>;
