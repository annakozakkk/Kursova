"use client";

import { useState, useEffect } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "@/app/reports/Reports.module.scss";

interface ClientActivity {
  clientId: number;
  fullName: string;
  phone: string;
  email: string | null;
  visitCount: number;
}

const ClientsReportPage = () => {
  const [data, setData] = useState<ClientActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/reports/clients");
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

    fetchData();
  }, []);

  if (loading) return <div className={styles.container}>Завантаження...</div>;

  return (
    <div className={styles.container}>
      <Breadcrumbs 
        items={[
          { label: "Звіти", href: "/reports" },
          { label: "Активність клієнтів" }
        ]} 
      />
      <h1 className={styles.title}>Звіт: Активність клієнтів</h1>
      
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ПІБ</th>
              <th>Телефон</th>
              <th>Email</th>
              <th>Кількість відвідувань</th>
            </tr>
          </thead>
          <tbody>
            {data.map((client) => (
              <tr key={client.clientId}>
                <td>{client.fullName}</td>
                <td>{client.phone}</td>
                <td>{client.email || "—"}</td>
                <td className={styles.visitCount}>{client.visitCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsReportPage;
