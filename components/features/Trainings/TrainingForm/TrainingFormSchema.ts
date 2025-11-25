import { z } from "zod";

export const createTrainingFormSchema = () => {
  return z.object({
    id: z.number().optional(),
    hallId: z.number().min(1, "Оберіть зал"),
    type: z
      .enum(["group", "individual"])
      .refine((val) => ["group", "individual"].includes(val), {
        message: "Оберіть тип тренування",
      }),
    trainingDate: z.string().min(1, "Оберіть дату тренування"),
    startTime: z
      .string()
      .regex(
        /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/,
        "Невірний формат часу (HH:MM)"
      ),
    endTime: z
      .string()
      .regex(
        /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/,
        "Невірний формат часу (HH:MM)"
      ),
    maxParticipants: z
      .number()
      .min(1, "Мінімальна кількість учасників - 1")
      .max(100, "Максимальна кількість учасників - 100"),
  });
};

export type TrainingFormDataType = z.infer<
  ReturnType<typeof createTrainingFormSchema>
>;
