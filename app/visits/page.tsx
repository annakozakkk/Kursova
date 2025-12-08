"use client";

import { useEffect, useState } from "react";
import VisitRegistrationForm from "@/components/features/Visits/VisitRegistrationForm/VisitRegistrationForm";
import TodayVisitsList from "@/components/features/Visits/TodayVisitsList/TodayVisitsList";
import VisitStats from "@/components/features/Visits/VisitStats/VisitStats";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "./VisitsPage.module.scss";
import { VisitsData } from "@/types/Visits/Visits";

const VisitsPage = () => {
  const [visitsData, setVisitsData] = useState<VisitsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchVisits = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/visits");
      if (!response.ok) {
        throw new Error("Помилка завантаження відвідувань");
      }
      const data = await response.json();
      setVisitsData(data);
      setError("");
    } catch (error) {
      console.error("Помилка:", error);
      setError("Помилка завантаження відвідувань");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  const handleVisitRegistered = () => {
    fetchVisits();
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Завантаження...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Breadcrumbs items={[{ label: "Відвідування" }]} />
      <h1 className={styles.pageTitle}>Реєстрація відвідувань</h1>

      <VisitRegistrationForm onVisitRegistered={handleVisitRegistered} />

      {visitsData && (
        <>
          <VisitStats
            totalVisits={visitsData.stats.totalVisits}
            uniqueClients={visitsData.stats.uniqueClients}
          />

          <TodayVisitsList visits={visitsData.visits} />
        </>
      )}
    </div>
  );
};

export default VisitsPage;
