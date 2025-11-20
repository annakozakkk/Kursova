"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import Button from "@/components/ui/Button/Button";
import InputField from "@/components/ui/InputField/InputField";
import {
  createHallFormSchema,
  HallFormDataType,
} from "./HallFormSchema";
import styles from "./HallForm.module.scss";

interface HallFormProps {
  hallData?: Partial<HallFormDataType>;
  onClose?: () => void;
  onSubmit?: (data: HallFormDataType) => void;
  isLoading?: boolean;
}

const HallForm = ({
  hallData,
  onClose,
  onSubmit,
  isLoading,
}: HallFormProps) => {
  const hallFormSchema = createHallFormSchema();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<HallFormDataType>({
    resolver: zodResolver(hallFormSchema),
    mode: "onSubmit",
    defaultValues: {
      name: hallData?.name || "",
      capacity: hallData?.capacity || 1,
      description: hallData?.description || "",
      ...hallData,
    },
  });

  const onSubmitHandler: SubmitHandler<HallFormDataType> = (data) => {
    if (onSubmit) {
      onSubmit(data);
    }
  };

  const onErrorHandler: SubmitErrorHandler<HallFormDataType> = (errors) => {
    console.log("Form errors:", errors);
  };

  return (
    <form
      id="hall-form"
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
            name="name"
            control={control}
            render={({ field }) => (
              <InputField
                label="Назва залу"
                {...field}
                placeholder="Введіть назву залу"
              />
            )}
          />
          {errors.name && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className={styles.formItem}>
          <Controller
            name="capacity"
            control={control}
            render={({ field }) => (
              <InputField
                label="Місткість"
                type="number"
                min={1}
                {...field}
                value={field.value || ""}
                onChange={(e) => field.onChange(Number(e.target.value))}
                placeholder="Введіть місткість"
              />
            )}
          />
          {errors.capacity && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.capacity.message}
            </span>
          )}
        </div>

        <div className={styles.formItem}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <InputField
                label="Опис (необов'язково)"
                {...field}
                value={field.value || ""}
                placeholder="Введіть опис залу"
                isTextArea
              />
            )}
          />
          {errors.description && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.description.message}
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
          form="hall-form"
          disabled={isLoading}
        >
          {isLoading
            ? "Збереження..."
            : hallData?.id
            ? "Оновити"
            : "Створити"}
        </Button>
      </div>
    </form>
  );
};

export default HallForm;

