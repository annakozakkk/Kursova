"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "./ClientDetailsPage.module.scss";
import ClientDetails, {
  ClientDetailsRef,
} from "@/components/features/Clients/ClientDetails/ClientDetails";
import ClientForm from "@/components/features/Clients/ClientForm/ClientForm";
import { ClientFormDataType } from "@/components/features/Clients/ClientForm/ClientFormSchema";

const ClientDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const clientId = params.id as string;
  const [showEditForm, setShowEditForm] = useState(false);
  const clientDetailsRef = useRef<ClientDetailsRef>(null);

  const [clientData, setClientData] = useState<any | null>(null);

  useEffect(() => {
    fetchClientData();
  }, [clientId]);

  const fetchClientData = async () => {
    const response = await fetch(`/api/clients/${clientId}`);
    if (response.ok) {
      const data = await response.json();
      setClientData(data);
    }
  };

  const handleSubmit = async (data: ClientFormDataType) => {
    console.log("data", data);

    try {
      const response = await fetch(`/api/clients/${clientId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Помилка оновлення:", errorData);
        return;
      }

      const updatedClient = await response.json();
      console.log("Клієнт оновлено:", updatedClient);
      setShowEditForm(false);

      // Оновити локальні дані
      fetchClientData();

      // Оновити ClientDetails компонент
      clientDetailsRef.current?.refetch();
    } catch (error) {
      console.error("Помилка:", error);
      alert("Помилка підключення до сервера");
    }
  };

  const clientFormData = {
    id: clientData?.client.id,
    fullName: clientData?.client.fullName,
    age: clientData?.client.age,
    phone: clientData?.client.phone,
    tariffPlanId: clientData?.tariffPlan?.id,
  };
  return (
    <div className={styles.container}>
      <Breadcrumbs 
        items={[
          { label: "Клієнти", href: "/clients" },
          { label: "Деталі клієнта" }
        ]} 
      />
      <div className={styles.header}>
        <h1 className={styles.title}>Деталі клієнта</h1>
      </div>
      <Button variant="primary" onClick={() => setShowEditForm(true)}>
        Редагувати
      </Button>
      {/* <Button variant="danger" onClick={() => setShowDeleteConfirmation(true)}>
        Видалити
      </Button> */}

      <ClientDetails ref={clientDetailsRef} clientId={clientId} />
      {showEditForm && (
        <ClientForm
          onClose={() => setShowEditForm(false)}
          clientData={clientFormData}
          onSubmit={handleSubmit}
        />
      )}

      {/* Поточний абонемент */}
    </div>
  );
};

export default ClientDetailsPage;
