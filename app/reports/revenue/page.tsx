"use client";

import { useState, useEffect } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "../Reports.module.scss";

interface RevenueData {
  totalRevenue: number;
  membershipCount: number;
}

const RevenueReportPage = () => {
  const [data, setData] = useState<RevenueData | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<"month" | "year">("month");
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        period,
        year: year.toString(),
        ...(period === "month" && { month: month.toString() }),
      });

      const response = await fetch(`/api/reports/revenue?${params}`);
      const result = await response.json();
      if (result.success) {
        setData(result.data);
      }
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [period, year, month]);

  if (loading) return <div className={styles.container}>Завантаження...</div>;

  return (
    <div className={styles.container}>
      <Breadcrumbs 
        items={[
          { label: "Звіти", href: "/reports" },
          { label: "Доходи клубу" }
        ]} 
      />
      <h1 className={styles.title}>Звіт: Доходи клубу</h1>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label>Період:</label>
          <select value={period} onChange={(e) => setPeriod(e.target.value as "month" | "year")}>
            <option value="month">Місяць</option>
            <option value="year">Рік</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label>Рік:</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value))}
            min="2020"
            max="2030"
          />
        </div>

        {period === "month" && (
          <div className={styles.filterGroup}>
            <label>Місяць:</label>
            <select value={month} onChange={(e) => setMonth(parseInt(e.target.value))}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {data && (
        <div className={styles.summary}>
          <div className={styles.summaryCard}>
            <h3>Загальний дохід</h3>
            <p className={styles.amount}>{parseFloat(data.totalRevenue.toString()).toFixed(2)} грн</p>
          </div>
          <div className={styles.summaryCard}>
            <h3>Кількість абонементів</h3>
            <p className={styles.count}>{data.membershipCount}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RevenueReportPage;
