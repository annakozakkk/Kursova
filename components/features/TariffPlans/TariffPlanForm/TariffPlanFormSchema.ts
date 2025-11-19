import { z } from "zod";

export const createTariffPlanFormSchema = () => {
  return z.object({
    id: z.number().optional(),
    name: z
      .string()
      .min(2, "Назва має містити мінімум 2 символи")
      .max(255, "Назва не може перевищувати 255 символів"),
    type: z
      .string()
      .min(1, "Тип є обов'язковим")
      .max(50, "Тип не може перевищувати 50 символів"),
    price: z
      .number()
      .min(0, "Ціна не може бути від'ємною")
      .positive("Ціна має бути більше 0"),
    durationDays: z
      .number()
      .min(1, "Тривалість має бути мінімум 1 день")
      .int("Тривалість має бути цілим числом"),
  });
};

export type TariffPlanFormDataType = z.infer<
  ReturnType<typeof createTariffPlanFormSchema>
>;
