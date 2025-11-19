import { useEffect, useState, useCallback } from "react";
import { format, differenceInDays, startOfDay } from "date-fns";
import { ClientDetailsData } from "@/types/Client/Client";

export const useClientDetails = (clientId: string) => {
  const [clientData, setClientData] = useState<ClientDetailsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchClientDetails = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/clients/${clientId}`);

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.error || "Помилка завантаження даних клієнта");
        setLoading(false);
        return;
      }
      const data = await response.json();
      setClientData(data);
    } catch (error) {
      console.error("Помилка:", error);
      setError("Помилка підключення до сервера");
    } finally {
      setLoading(false);
    }
  }, [clientId]);

  useEffect(() => {
    if (clientId) {
      fetchClientDetails();
    }
  }, [clientId, fetchClientDetails]);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return format(date, "dd.MM.yyyy");
  };

  const calculateDaysRemaining = (endDate: string): number => {
    const today = startOfDay(new Date());
    const end = startOfDay(new Date(endDate));
    return differenceInDays(end, today);
  };

  const getMembershipStatus = () => {
    if (!clientData?.membership) {
      return { text: "Немає абонемента", status: "inactive" };
    }

    const daysRemaining = calculateDaysRemaining(clientData.membership.endDate);

    if (daysRemaining < 0) {
      return { text: "Закінчився", status: "expired" };
    } else if (daysRemaining === 0) {
      return { text: "Закінчується сьогодні", status: "expiring" };
    } else {
      return { text: "Активний", status: "active" };
    }
  };

  const membershipStatus = getMembershipStatus();
  const daysRemaining = clientData?.membership
    ? calculateDaysRemaining(clientData.membership.endDate)
    : null;

  return {
    clientData,
    loading,
    error,
    formatDate,
    membershipStatus,
    daysRemaining,
    refetch: fetchClientDetails,
  };
};
