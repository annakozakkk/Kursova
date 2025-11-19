export interface Visit {
  id: number;
  clientId: number;
  visitDate: string;
  client: {
    id: number;
    fullName: string;
    phone: string;
  };
  membership: {
    id: number;
    isActive: boolean;
    endDate: string;
  } | null;
  tariffPlan: {
    id: number;
    name: string;
  } | null;
}

export interface VisitsData {
  visits: Visit[];
  stats: {
    totalVisits: number;
    uniqueClients: number;
  };
}
