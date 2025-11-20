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
import {
  createTrainerFormSchema,
  TrainerFormDataType,
} from "./TrainerFormSchema";
import styles from "./TrainerForm.module.scss";

interface TrainerFormProps {
  trainerData?: TrainerFormDataType;
  onClose?: () => void;
  onSubmit?: (data: TrainerFormDataType) => void;
  isLoading?: boolean;
}

const TrainerForm = ({
  trainerData,
  onClose,
  onSubmit,
  isLoading,
}: TrainerFormProps) => {
  const trainerFormSchema = createTrainerFormSchema();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TrainerFormDataType>({
    resolver: zodResolver(trainerFormSchema),
    mode: "onSubmit",
    defaultValues: {
      id: trainerData?.id,
      fullName: trainerData?.fullName || "",
      specialization: trainerData?.specialization || "",
      phone: trainerData?.phone || "",
      email: trainerData?.email || "",
    },
  });

  const onSubmitHandler: SubmitHandler<TrainerFormDataType> = (data) => {
    if (onSubmit) {
      onSubmit(data);
    }
  };

  const onErrorHandler: SubmitErrorHandler<TrainerFormDataType> = (errors) => {
    console.log("Form errors:", errors);
  };

  return (
    <form
      id="trainer-form"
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

        {/* Section => ПІБ */}
        <div>
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <InputField
                label="ПІБ"
                placeholder="Іван Петренко"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                maxLength={255}
                required
              />
            )}
          />
          {errors.fullName && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.fullName.message}
            </span>
          )}
        </div>

        {/* Section => Спеціалізація */}
        <div>
          <Controller
            name="specialization"
            control={control}
            render={({ field }) => (
              <InputField
                label="Спеціалізація"
                placeholder="Фітнес, Йога, Бокс..."
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                maxLength={255}
                required
              />
            )}
          />
          {errors.specialization && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.specialization.message}
            </span>
          )}
        </div>

        {/* Section => Телефон */}
        <div>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <InputField
                label="Телефон (опціонально)"
                placeholder="+380501234567"
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                maxLength={20}
                inputMode="tel"
              />
            )}
          />
          {errors.phone && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.phone.message}
            </span>
          )}
        </div>

        {/* Section => Email */}
        <div>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <InputField
                label="Email (опціонально)"
                placeholder="trainer@example.com"
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                type="email"
                inputMode="email"
              />
            )}
          />
          {errors.email && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.email.message}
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
          form="trainer-form"
          disabled={isLoading}
        >
          {isLoading ? "Збереження..." : "Зберегти"}
        </Button>
      </div>
    </form>
  );
};

export default TrainerForm;
