"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import InputField from "@/components/ui/InputField/InputField";
import Button from "@/components/ui/Button/Button";
import Select from "@/components/ui/Select/Select";
import {
  createScheduleFormSchema,
  ScheduleFormDataType,
} from "./ScheduleFormSchema";
import styles from "./ScheduleForm.module.scss";

interface ScheduleFormProps {
  scheduleData?: ScheduleFormDataType;
  onClose?: () => void;
  onSubmit?: (data: ScheduleFormDataType) => void;
  isLoading?: boolean;
}

const dayOptions = [
  { value: "0", label: "Неділя" },
  { value: "1", label: "Понеділок" },
  { value: "2", label: "Вівторок" },
  { value: "3", label: "Середа" },
  { value: "4", label: "Четвер" },
  { value: "5", label: "П'ятниця" },
  { value: "6", label: "Субота" },
];

const ScheduleForm = ({
  scheduleData,
  onClose,
  onSubmit,
  isLoading,
}: ScheduleFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ScheduleFormDataType>({
    resolver: zodResolver(createScheduleFormSchema()),
    defaultValues: scheduleData || {
      dayOfWeek: 0,
      startTime: "09:00",
      endTime: "18:00",
    },
  });

  const onSubmitHandler: SubmitHandler<ScheduleFormDataType> = (data) => {
    if (onSubmit) {
      onSubmit(data);
    }
  };

  const onErrorHandler: SubmitErrorHandler<ScheduleFormDataType> = (errors) => {
    console.error("Помилки форми:", errors);
  };

  return (
    <form
      id="schedule-form"
      onSubmit={handleSubmit(onSubmitHandler, onErrorHandler)}
      className={styles.form}
    >
      <div className={styles.formContent}>
        <Controller
          name="id"
          control={control}
          render={({ field }) => (
            <input type="hidden" {...field} value={field.value || ""} />
          )}
        />

        <div className={styles.formItem}>
          <Controller
            name="dayOfWeek"
            control={control}
            render={({ field }) => (
              <Select
                selectLabel="День тижня"
                options={dayOptions}
                value={dayOptions.find(
                  (option) => option.value === String(field.value)
                )}
                onChange={(option) => field.onChange(Number(option.value))}
                placeholder="Оберіть день тижня"
              />
            )}
          />
          {errors.dayOfWeek && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.dayOfWeek.message}
            </span>
          )}
        </div>

        <div>
          <Controller
            name="startTime"
            control={control}
            render={({ field }) => (
              <InputField
                label="Час початку"
                placeholder="09:00"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                type="time"
                required
              />
            )}
          />
          {errors.startTime && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.startTime.message}
            </span>
          )}
        </div>

        <div>
          <Controller
            name="endTime"
            control={control}
            render={({ field }) => (
              <InputField
                label="Час закінчення"
                placeholder="18:00"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                type="time"
                required
              />
            )}
          />
          {errors.endTime && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.endTime.message}
            </span>
          )}
        </div>
      </div>

      <div className={styles.formButtons}>
        <Button
          type="button"
          variant="danger"
          onClick={() => {
            if (onClose) {
              onClose();
            }
          }}
        >
          Скасувати
        </Button>
        <Button
          type="submit"
          variant="primary"
          form="schedule-form"
          disabled={isLoading}
        >
          {isLoading ? "Збереження..." : "Зберегти"}
        </Button>
      </div>
    </form>
  );
};

export default ScheduleForm;
