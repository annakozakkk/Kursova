"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ClientForm from "@/components/features/Clients/ClientForm/ClientForm";
import { ClientFormDataType } from "@/components/features/Clients/ClientForm/ClientFormSchema";
import ClientsList from "@/components/features/Clients/СlientsList/ClientsList";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";

import styles from "./Clients.module.scss";
import Button from "@/components/ui/Button/Button";

const ClientsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSubmit = async (data: ClientFormDataType) => {
    setLoading(true);

    try {
      const response = await fetch("/api/clients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: data.fullName,
          age: data.age,
          phone: data.phone,
          tariffPlanId: data.tariffPlanId || null,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setLoading(false);
        return;
      }

      const newClient = await response.json();
      console.log("Клієнт створено:", newClient);

      setShowForm(false);
      setRefreshKey((prev) => prev + 1);
    } catch (error) {
      console.error("Помилка:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setShowForm(false);
  };

  return (
    <div className={styles.container}>
      <Breadcrumbs items={[{ label: "Клієнти" }]} />
      <div className={styles.header}>
        <h1 className={styles.title}>Облік клієнтів</h1>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Сховати форму" : "+ Додати клієнта"}
        </Button>
      </div>

      {showForm && (
        <div className={styles.formContainer}>
          <h2 className={styles.formTitle}>Новий клієнт</h2>
          <ClientForm
            onSubmit={handleSubmit}
            onClose={handleClose}
            isLoading={loading}
          />
        </div>
      )}

      <ClientsList refreshKey={refreshKey} />
    </div>
  );
};

export default ClientsPage;
