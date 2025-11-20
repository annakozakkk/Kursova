export interface TrainerDetailsData {
  trainer: {
    id: number;
    fullName: string;
    specialization: string;
    phone: string | null;
    email: string | null;
    createdAt: string;
  };
}

export interface TrainerListData {
  id: number;
  fullName: string;
  specialization: string;
  phone: string | null;
  email: string | null;
  createdAt: string;
  scheduleCount: number;
}
