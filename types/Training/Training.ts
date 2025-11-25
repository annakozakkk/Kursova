export interface Training {
  id: number;
  trainerId: number;
  hallId: number;
  type: "group" | "individual";
  trainingDate: string;
  startTime: string;
  endTime: string;
  maxParticipants: number;
  currentParticipants: number;
  createdAt: string;
}

export interface TrainingWithDetails extends Training {
  hallName?: string;
  trainerName?: string;
  trainerSpecialization?: string;
}
