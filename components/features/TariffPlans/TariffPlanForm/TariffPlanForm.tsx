"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import InputField from "@/components/ui/InputField/InputField";
import Select from "@/components/ui/Select/Select";
import Button from "@/components/ui/Button/Button";
import {
  createTariffPlanFormSchema,
  TariffPlanFormDataType,
} from "./TariffPlanFormSchema";
import styles from "./TariffPlanForm.module.scss";
interface TariffPlanFormProps {
  tariffPlanData?: TariffPlanFormDataType;
  onClose?: () => void;
  onSubmit?: (data: TariffPlanFormDataType) => void;
  isLoading?: boolean;
}

const TariffPlanForm = ({
  tariffPlanData,
  onClose,
  onSubmit,
  isLoading,
}: TariffPlanFormProps) => {
  const tariffPlanFormSchema = createTariffPlanFormSchema();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TariffPlanFormDataType>({
    resolver: zodResolver(tariffPlanFormSchema),
    mode: "onSubmit",
    defaultValues: {
      id: tariffPlanData?.id,
      name: tariffPlanData?.name || "",
      type: tariffPlanData?.type || "monthly",
      price: tariffPlanData?.price || undefined,
      durationDays: tariffPlanData?.durationDays || undefined,
    },
  });

  const onSubmitHandler: SubmitHandler<TariffPlanFormDataType> = (data) => {
    if (onSubmit) {
      onSubmit(data);
    }
  };

  const typeOptions = [
    { value: "single", label: "Разовий" },
    { value: "monthly", label: "Місячний" },
    { value: "quarterly", label: "Квартальний" },
    { value: "yearly", label: "Річний" },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmitHandler)} className={styles.form}>
      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <div>
            <InputField
              label="Назва *"
              placeholder="Абонемент на місяць"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              required
            />
            {errors.name && (
              <p className={styles.errorMessage}>{errors.name.message}</p>
            )}
          </div>
        )}
      />

      <Controller
        name="type"
        control={control}
        render={({ field }) => (
          <div>
            <Select
              selectLabel="Тип *"
              value={field.value}
              onChange={(option) => field.onChange(option.value)}
              options={typeOptions}
            />
            {errors.type && (
              <p className={styles.errorMessage}>{errors.type.message}</p>
            )}
          </div>
        )}
      />

      <Controller
        name="price"
        control={control}
        render={({ field }) => (
          <div>
            <InputField
              label="Ціна (грн) *"
              type="number"
              placeholder="1500.00"
              value={field.value}
              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
              onBlur={field.onBlur}
              min={0}
              required
            />
            {errors.price && (
              <p className={styles.errorMessage}>{errors.price.message}</p>
            )}
          </div>
        )}
      />

      <Controller
        name="durationDays"
        control={control}
        render={({ field }) => (
          <div>
            <InputField
              label="Тривалість (днів) *"
              type="number"
              placeholder="30"
              value={field.value}
              onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
              onBlur={field.onBlur}
              min={1}
              required
            />
            {errors.durationDays && (
              <p className={styles.errorMessage}>
                {errors.durationDays.message}
              </p>
            )}
          </div>
        )}
      />

      <div className={styles.formButtons}>
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? "Створення..." : "Створити тарифний план"}
        </Button>
        {onClose && (
          <Button type="button" variant="danger" onClick={onClose}>
            Скасувати
          </Button>
        )}
      </div>
    </form>
  );
};

export default TariffPlanForm;
