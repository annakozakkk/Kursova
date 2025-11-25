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
import Button from "@/components/ui/Button/Button";
import Select from "@/components/ui/Select/Select";
import TimePicker from "@/components/ui/TimePicker/TimePicker";
import {
  createTrainingFormSchema,
  TrainingFormDataType,
} from "./TrainingFormSchema";
import styles from "./TrainingForm.module.scss";

interface TrainingFormProps {
  trainingData?: TrainingFormDataType;
  trainerId: number;
  onClose?: () => void;
  onSubmit?: (data: TrainingFormDataType) => void;
  isLoading?: boolean;
}

interface Hall {
  id: number;
  name: string;
  capacity: number;
}

const typeOptions = [
  { value: "group", label: "Групове" },
  { value: "individual", label: "Індивідуальне" },
];

const TrainingForm = ({
  trainingData,
  trainerId,
  onClose,
  onSubmit,
  isLoading,
}: TrainingFormProps) => {
  const [halls, setHalls] = useState<Hall[]>([]);
  const [loadingHalls, setLoadingHalls] = useState(true);
  const [selectedType, setSelectedType] = useState<"group" | "individual">(
    trainingData?.type || "group"
  );

  useEffect(() => {
    const fetchHalls = async () => {
      try {
        const response = await fetch("/api/halls");
        if (response.ok) {
          const data = await response.json();
          setHalls(data);
        }
      } catch (error) {
        console.error("Помилка завантаження залів:", error);
      } finally {
        setLoadingHalls(false);
      }
    };

    fetchHalls();
  }, []);

  const hallOptions = halls.map((hall) => ({
    value: String(hall.id),
    label: `${hall.name} (місткість: ${hall.capacity})`,
  }));

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TrainingFormDataType>({
    resolver: zodResolver(createTrainingFormSchema()),
    defaultValues: trainingData || {
      hallId: 0,
      type: "group",
      trainingDate: "",
      startTime: "09:00",
      endTime: "10:00",
      maxParticipants: 1,
    },
  });

  const watchedType = watch("type");
  const watchedMaxParticipants = watch("maxParticipants");

  useEffect(() => {
    if (watchedType === "individual") {
      setSelectedType("individual");
      setValue("maxParticipants", 1);
    } else {
      setSelectedType("group");
      if (watchedMaxParticipants < 2) {
        setValue("maxParticipants", 2);
      }
    }
  }, [watchedType, setValue, watchedMaxParticipants]);

  const onSubmitHandler: SubmitHandler<TrainingFormDataType> = (data) => {
    if (data.type === "individual" && data.maxParticipants !== 1) {
      alert("Індивідуальне тренування може мати лише 1 учасника");
      return;
    }
    if (data.type === "group" && data.maxParticipants < 2) {
      alert("Групове тренування має мати мінімум 2 учасники");
      return;
    }
    if (onSubmit) {
      onSubmit(data);
    }
  };

  const onErrorHandler: SubmitErrorHandler<TrainingFormDataType> = (errors) => {
    console.error("Помилки форми:", errors);
  };

  return (
    <form
      id="training-form"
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
            name="hallId"
            control={control}
            render={({ field }) => (
              <Select
                selectLabel="Зал"
                options={hallOptions}
                value={
                  hallOptions.find(
                    (option) => option.value === String(field.value)
                  ) || null
                }
                onChange={(option) => field.onChange(Number(option.value))}
                placeholder={
                  loadingHalls ? "Завантаження..." : "Оберіть зал"
                }
                disabled={loadingHalls}
              />
            )}
          />
          {errors.hallId && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.hallId.message}
            </span>
          )}
        </div>

        <div className={styles.formItem}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <Select
                selectLabel="Тип тренування"
                options={typeOptions}
                value={typeOptions.find(
                  (option) => option.value === field.value
                )}
                onChange={(option) => {
                  field.onChange(option.value);
                  if (option.value === "individual") {
                    setValue("maxParticipants", 1);
                  } else if (option.value === "group") {
                    const current = watch("maxParticipants");
                    if (current < 2) {
                      setValue("maxParticipants", 2);
                    }
                  }
                }}
                placeholder="Оберіть тип тренування"
              />
            )}
          />
          {errors.type && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.type.message}
            </span>
          )}
        </div>

        <div className={styles.formItem}>
          <Controller
            name="trainingDate"
            control={control}
            render={({ field }) => (
              <InputField
                label="Дата тренування"
                placeholder="Оберіть дату"
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={(_e) => field.onBlur()}
                type="date"
                required
              />
            )}
          />
          {errors.trainingDate && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.trainingDate.message}
            </span>
          )}
        </div>

        <div className={styles.formItem}>
          <Controller
            name="startTime"
            control={control}
            render={({ field }) => (
              <TimePicker
                label="Час початку"
                placeholder="09:00"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                required
                error={errors.startTime?.message}
              />
            )}
          />
        </div>

        <div className={styles.formItem}>
          <Controller
            name="endTime"
            control={control}
            render={({ field }) => (
              <TimePicker
                label="Час закінчення"
                placeholder="10:00"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                required
                error={errors.endTime?.message}
              />
            )}
          />
        </div>

        <div className={styles.formItem}>
          <Controller
            name="maxParticipants"
            control={control}
            render={({ field }) => (
              <InputField
                label="Максимальна кількість учасників"
                type="number"
                min={selectedType === "individual" ? 1 : 2}
                max={100}
                value={field.value || ""}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (selectedType === "individual") {
                    field.onChange(1);
                  } else {
                    field.onChange(value);
                  }
                }}
                onBlur={(_e) => field.onBlur()}
                placeholder="Введіть кількість учасників"
                disabled={selectedType === "individual"}
                required
              />
            )}
          />
          {errors.maxParticipants && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.maxParticipants.message}
            </span>
          )}
          {selectedType === "individual" && (
            <span className="text-gray-500 text-sm mt-1 block">
              Для індивідуального тренування кількість учасників завжди 1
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
          form="training-form"
          disabled={isLoading}
        >
          {isLoading ? "Збереження..." : "Зберегти"}
        </Button>
      </div>
    </form>
  );
};

export default TrainingForm;

