import {
  TrainingRepository,
  CreateTrainingDto,
  UpdateTrainingDto,
} from "../repositories/TrainingRepository";
import { Training, TrainingWithDetails } from "@/types/Training/Training";

export class TrainingService {
  private trainingRepository: TrainingRepository;

  constructor(trainingRepository?: TrainingRepository) {
    this.trainingRepository = trainingRepository || new TrainingRepository();
  }

  async createTraining(data: CreateTrainingDto): Promise<Training> {
    if (!data.trainerId || !data.hallId || !data.type || !data.trainingDate) {
      throw new Error("Всі обов'язкові поля мають бути заповнені");
    }

    if (data.type === "individual" && data.maxParticipants !== 1) {
      throw new Error("Індивідуальне тренування може мати лише 1 учасника");
    }

    if (data.type === "group" && data.maxParticipants < 2) {
      throw new Error("Групове тренування має мати мінімум 2 учасники");
    }

    return await this.trainingRepository.create(data);
  }

  async getTrainingById(
    trainingId: number
  ): Promise<TrainingWithDetails | null> {
    return await this.trainingRepository.findById(trainingId);
  }

  async getTrainingsByTrainerId(
    trainerId: number
  ): Promise<TrainingWithDetails[]> {
    return await this.trainingRepository.findByTrainerId(trainerId);
  }

  async updateTraining(
    trainingId: number,
    data: UpdateTrainingDto
  ): Promise<Training | null> {
    return await this.trainingRepository.update(trainingId, data);
  }

  async deleteTraining(trainingId: number): Promise<boolean> {
    return await this.trainingRepository.delete(trainingId);
  }

  async getAllTrainings(): Promise<TrainingWithDetails[]> {
    return await this.trainingRepository.findAll();
  }
}
