export interface TrainerSchedule {
  id: number;
  trainerId: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface TrainerDetailsData {
  trainer: {
    id: number;
    fullName: string;
    specialization: string;
    phone: string | null;
    email: string | null;
    createdAt: string;
  };
  schedules?: TrainerSchedule[];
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
