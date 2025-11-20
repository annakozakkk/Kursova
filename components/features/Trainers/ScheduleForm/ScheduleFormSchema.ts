import { z } from "zod";

export const createScheduleFormSchema = () => {
  return z.object({
    id: z.number().optional(),
    dayOfWeek: z
      .number()
      .min(0, "День тижня має бути від 0 до 6")
      .max(6, "День тижня має бути від 0 до 6"),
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
  });
};

export type ScheduleFormDataType = z.infer<
  ReturnType<typeof createScheduleFormSchema>
>;
