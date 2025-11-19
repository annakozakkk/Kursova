export interface ClientDetailsData {
  client: {
    id: number;
    fullName: string;
    age: number;
    phone: string;
    createdAt: string;
  };
  membership: {
    id: number;
    startDate: string;
    endDate: string;
    isActive: boolean;
  } | null;
  tariffPlan: {
    id: number;
    name: string;
    type: string;
    price: string;
    durationDays: number;
  } | null;
  visits: Array<{
    id: number;
    visitDate: string;
  }>;
  visitCount: number;
}

export interface ClientListData {
  id: number;
  fullName: string;
  age: number;
  phone: string;
  createdAt: string;
  membership: {
    id: number;
    startDate: string;
    endDate: string;
    isActive: boolean;
  } | null;
  tariffPlan: {
    id: number;
    name: string;
    type: string;
  } | null;
  visitCount: number;
  lastVisitDate: string | null;
}

export interface Client {
  id: number;
  fullName: string;
  phone: string;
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
