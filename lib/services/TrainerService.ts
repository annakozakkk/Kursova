import {
  TrainerRepository,
  CreateTrainerDto,
  UpdateTrainerDto,
  CreateScheduleDto,
  UpdateScheduleDto,
} from "../repositories/TrainerRepository";
import { TrainerDetailsData, TrainerSchedule } from "@/types/Trainer/Trainer";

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

  async getTrainerSchedules(trainerId: number): Promise<TrainerSchedule[]> {
    return await this.trainerRepository.getSchedulesByTrainerId(trainerId);
  }

  async addSchedule(data: CreateScheduleDto): Promise<TrainerSchedule> {
    if (
      data.dayOfWeek < 0 ||
      data.dayOfWeek > 6 ||
      !data.startTime ||
      !data.endTime
    ) {
      throw new Error("Невірні дані графіку");
    }

    return await this.trainerRepository.addSchedule(data);
  }

  async updateSchedule(
    scheduleId: number,
    data: UpdateScheduleDto
  ): Promise<TrainerSchedule> {
    if (
      data.dayOfWeek !== undefined &&
      (data.dayOfWeek < 0 || data.dayOfWeek > 6)
    ) {
      throw new Error("Невірний день тижня");
    }

    return await this.trainerRepository.updateSchedule(scheduleId, data);
  }

  async deleteSchedule(scheduleId: number): Promise<boolean> {
    return await this.trainerRepository.deleteSchedule(scheduleId);
  }
}
