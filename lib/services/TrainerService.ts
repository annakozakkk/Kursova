import {
  TrainerRepository,
  CreateTrainerDto,
  UpdateTrainerDto,
} from "../repositories/TrainerRepository";
import { TrainerDetailsData } from "@/types/Trainer/Trainer";

export class TrainerService {
  private trainerRepository: TrainerRepository;

  constructor(trainerRepository?: TrainerRepository) {
    this.trainerRepository = trainerRepository || new TrainerRepository();
  }

  async createTrainer(data: CreateTrainerDto): Promise<any> {
    if (!data.fullName || !data.specialization) {
      throw new Error("ПІБ та спеціалізація обов'язкові");
    }

    return await this.trainerRepository.create(data);
  }

  async updateTrainer(
    trainerId: number,
    data: UpdateTrainerDto
  ): Promise<TrainerDetailsData | null> {
    return await this.trainerRepository.update(trainerId, data);
  }

  async getTrainerDetails(
    trainerId: number
  ): Promise<TrainerDetailsData | null> {
    return await this.trainerRepository.findById(trainerId);
  }

  async getAllTrainers(): Promise<any[]> {
    return await this.trainerRepository.findAll();
  }

  async deleteTrainer(trainerId: number): Promise<boolean> {
    return await this.trainerRepository.delete(trainerId);
  }
}
