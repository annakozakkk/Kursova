"use client";

import { useState, useEffect } from "react";
import TariffPlanForm from "@/components/features/TariffPlans/TariffPlanForm/TariffPlanForm";
import { TariffPlanFormDataType } from "@/components/features/TariffPlans/TariffPlanForm/TariffPlanFormSchema";
import Button from "@/components/ui/Button/Button";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "./TariffPlanPage.module.scss";
import TariffPlanList from "@/components/features/TariffPlans/TariffPlanList/TariffPlanList";
interface TariffPlan {
  id: number;
  name: string;
  type: string;
  price: string;
  durationDays: number;
  createdAt: string;
}

const TariffPlansPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tariffPlans, setTariffPlans] = useState<TariffPlan[]>([]);

  useEffect(() => {
    fetchTariffPlans();
  }, []);

  const fetchTariffPlans = async () => {
    try {
      const response = await fetch("/api/tariff-plans");
      if (response.ok) {
        const data = await response.json();
        setTariffPlans(data);
      }
    } catch (error) {
      console.error("Помилка завантаження тарифних планів:", error);
    }
  };

  const handleSubmit = async (data: TariffPlanFormDataType) => {
    setLoading(true);

    try {
      const response = await fetch("/api/tariff-plans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          type: data.type,
          price: data.price,
          durationDays: data.durationDays,
        }),
      });

      if (!response.ok) {
        return;
      }

      const newPlan = await response.json();
      console.log("Тарифний план створено:", newPlan);

      setShowForm(false);

      fetchTariffPlans();
    } catch (error) {
      console.error("Помилка:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      single: "Разовий",
      monthly: "Місячний",
      yearly: "Річний",
      quarterly: "Квартальний",
    };
    return labels[type] || type;
  };

  return (
    <div className={styles.container}>
      <Breadcrumbs items={[{ label: "Тарифні плани" }]} />
      <div className={styles.header}>
        <h1 className={styles.title}>Тарифні плани</h1>
        <Button onClick={() => setShowForm(!showForm)} variant="primary">
          {showForm ? "Скасувати" : "+ Додати тарифний план"}
        </Button>
      </div>

      {showForm && (
        <div className={styles.formContainer}>
          <h2 className={styles.formTitle}>Новий тарифний план</h2>
          <TariffPlanForm
            onSubmit={handleSubmit}
            onClose={() => {
              setShowForm(false);
            }}
            isLoading={loading}
          />
        </div>
      )}

      <div className={styles.tariffPlansList}>
        <TariffPlanList tariffPlans={tariffPlans} getTypeLabel={getTypeLabel} />
      </div>
    </div>
  );
};

export default TariffPlansPage;
