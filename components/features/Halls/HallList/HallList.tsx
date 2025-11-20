"use client";

import { useEffect, useState } from "react";
import styles from "./HallList.module.scss";
import { HallListData } from "@/types/Hall/Hall";

const HallList = () => {
  const [halls, setHalls] = useState<HallListData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHalls = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/halls");
      if (!response.ok) {
        throw new Error("Помилка завантаження залів");
      }
      const data = await response.json();
      setHalls(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Помилка завантаження даних");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHalls();
  }, []);

  if (loading) {
    return <div className={styles.loading}>Завантаження...</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead className={styles.tableHeader}>
          <tr className={styles.tableHeaderRow}>
            <th className={styles.tableHeaderCell}>ID</th>
            <th className={styles.tableHeaderCell}>Назва</th>
            <th className={styles.tableHeaderCell}>Місткість</th>
            <th className={styles.tableHeaderCell}>Опис</th>
          </tr>
        </thead>
        <tbody>
          {halls.length > 0 ? (
            halls.map((hall) => (
              <tr key={hall.id} className={styles.tableBodyRow}>
                <td className={styles.tableCell}>{hall.id}</td>
                <td className={styles.tableCell}>{hall.name}</td>
                <td className={styles.tableCell}>{hall.capacity}</td>
                <td className={styles.tableCell}>
                  {hall.description || "-"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className={styles.noHalls}>
                <p>Немає залів</p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HallList;
