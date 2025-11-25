"use client";

import { useMemo } from "react";
import { TrainingWithDetails } from "@/types/Training/Training";
import Select from "@/components/ui/Select/Select";
import Button from "@/components/ui/Button/Button";
import styles from "./TrainingFilters.module.scss";

interface TrainingFiltersProps {
  trainings: TrainingWithDetails[];
  filterType: string;
  filterSpecialization: string;
  filterTrainer: string;
  filteredCount: number;
  onFilterTypeChange: (value: string) => void;
  onFilterSpecializationChange: (value: string) => void;
  onFilterTrainerChange: (value: string) => void;
  onClearFilters: () => void;
}

const TrainingFilters = ({
  trainings,
  filterType,
  filterSpecialization,
  filterTrainer,
  filteredCount,
  onFilterTypeChange,
  onFilterSpecializationChange,
  onFilterTrainerChange,
  onClearFilters,
}: TrainingFiltersProps) => {
  // Extract unique values for filters
  const uniqueSpecializations = useMemo(() => {
    const specializations = trainings
      .map((t) => t.trainerSpecialization)
      .filter((s): s is string => !!s);
    return Array.from(new Set(specializations)).sort();
  }, [trainings]);

  const uniqueTrainers = useMemo(() => {
    const trainers = trainings
      .map((t) => t.trainerName)
      .filter((t): t is string => !!t);
    return Array.from(new Set(trainers)).sort();
  }, [trainings]);

  const typeOptions = [
    { value: "", label: "Всі типи" },
    { value: "group", label: "Групове" },
    { value: "individual", label: "Індивідуальне" },
  ];

  const specializationOptions = [
    { value: "", label: "Всі спеціалізації" },
    ...uniqueSpecializations.map((spec) => ({ value: spec, label: spec })),
  ];

  const trainerOptions = [
    { value: "", label: "Всі тренери" },
    ...uniqueTrainers.map((trainer) => ({ value: trainer, label: trainer })),
  ];

  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filters}>
        <Select
          selectLabel="Тип тренування"
          options={typeOptions}
          value={typeOptions.find((opt) => opt.value === filterType) || null}
          onChange={(option) => onFilterTypeChange(option.value as string)}
          placeholder="Оберіть тип"
        />
        <Select
          selectLabel="Спеціалізація"
          options={specializationOptions}
          value={
            specializationOptions.find(
              (opt) => opt.value === filterSpecialization
            ) || null
          }
          onChange={(option) =>
            onFilterSpecializationChange(option.value as string)
          }
          placeholder="Оберіть спеціалізацію"
        />
        <Select
          selectLabel="Тренер"
          options={trainerOptions}
          value={
            trainerOptions.find((opt) => opt.value === filterTrainer) || null
          }
          onChange={(option) => onFilterTrainerChange(option.value as string)}
          placeholder="Оберіть тренера"
        />
        {(filterType || filterSpecialization || filterTrainer) && (
          <Button
            variant="danger"
            onClick={onClearFilters}
            className={styles.clearFiltersButton}
          >
            Очистити фільтри
          </Button>
        )}
      </div>
      <div className={styles.resultsCount}>
        Знайдено: {filteredCount} з {trainings.length}
      </div>
    </div>
  );
};

export default TrainingFilters;
