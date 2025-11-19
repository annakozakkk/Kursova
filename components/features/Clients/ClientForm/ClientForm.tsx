"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Controller,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { useEffect, useState } from "react";
import InputField from "@/components/ui/InputField/InputField";
import Select from "@/components/ui/Select/Select";
import Button from "@/components/ui/Button/Button";
import { createClientFormSchema, ClientFormDataType } from "./ClientFormSchema";
import styles from "./ClientForm.module.scss";
interface TariffPlan {
  id: number;
  name: string;
  type: string;
  price: string;
  durationDays: number;
}

interface ClientFormProps {
  clientData?: ClientFormDataType;
  onClose?: () => void;
  onSubmit?: (data: ClientFormDataType) => void;
  isLoading?: boolean;
}

const ClientForm = ({
  clientData,
  onClose,
  onSubmit,
  isLoading,
}: ClientFormProps) => {
  const [tariffPlans, setTariffPlans] = useState<TariffPlan[]>([]);
  const [loadingTariffPlans, setLoadingTariffPlans] = useState(false);

  useEffect(() => {
    fetchTariffPlans();
  }, []);

  const fetchTariffPlans = async () => {
    setLoadingTariffPlans(true);
    try {
      const response = await fetch("/api/tariff-plans");
      if (response.ok) {
        const data = await response.json();
        setTariffPlans(data);
      }
    } catch (error) {
      console.error("Помилка завантаження тарифних планів:", error);
    } finally {
      setLoadingTariffPlans(false);
    }
  };

  const clientFormSchema = createClientFormSchema();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ClientFormDataType>({
    resolver: zodResolver(clientFormSchema),
    mode: "onSubmit",
    defaultValues: {
      id: clientData?.id,
      fullName: clientData?.fullName || "",
      age: clientData?.age || undefined,
      phone: clientData?.phone || "",
      tariffPlanId: clientData?.tariffPlanId ?? null,
    },
  });

  const tariffPlanId = watch("tariffPlanId");

  const onSubmitHandler: SubmitHandler<ClientFormDataType> = (data) => {
    if (onSubmit) {
      onSubmit(data);
    }
  };

  const onErrorHandler: SubmitErrorHandler<ClientFormDataType> = (errors) => {
    console.log("Form errors:", errors);
  };

  const tariffPlanOptions = [
    { value: "", label: "Без тарифного плану" },
    ...tariffPlans.map((plan) => ({
      value: String(plan.id),
      label: `${plan.name} - ${plan.price} грн (${plan.durationDays} днів)`,
    })),
  ];

  const currentTariffPlanValue =
    tariffPlanId !== null && tariffPlanId !== undefined
      ? String(tariffPlanId)
      : "";
  const currentTariffPlan =
    tariffPlanOptions.find((opt) => opt.value === currentTariffPlanValue) ||
    tariffPlanOptions[0];

  return (
    <form
      id="client-form"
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
        <div className={styles.formItem}>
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

        {/* Section => Вік */}
        <div>
          <Controller
            name="age"
            control={control}
            render={({ field }) => (
              <InputField
                label="Вік"
                type="number"
                placeholder="28"
                value={field.value || ""}
                onChange={(e) =>
                  field.onChange(
                    e.target.value === "" ? undefined : Number(e.target.value)
                  )
                }
                onBlur={(_e) => field.onBlur()}
                min={1}
                max={120}
                required
              />
            )}
          />
          {errors.age && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.age.message}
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
                label="Телефон"
                type="tel"
                placeholder="+380501234567"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                maxLength={20}
                inputMode="tel"
                required
              />
            )}
          />
          {errors.phone && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.phone.message}
            </span>
          )}
        </div>

        {/* Section => Тарифний план */}
        <div>
          <Controller
            name="tariffPlanId"
            control={control}
            render={({ field }) => (
              <Select
                selectLabel="Тарифний план (опціонально)"
                options={tariffPlanOptions}
                onChange={(option) => {
                  const value =
                    option.value === "" ? null : Number(option.value);
                  field.onChange(value);
                }}
                value={currentTariffPlan}
                placeholder="Оберіть тарифний план"
                disabled={loadingTariffPlans}
              />
            )}
          />
          {errors.tariffPlanId && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.tariffPlanId.message}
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
          form="client-form"
          disabled={isLoading}
        >
          {isLoading ? "Збереження..." : "Зберегти"}
        </Button>
      </div>
    </form>
  );
};

export default ClientForm;
