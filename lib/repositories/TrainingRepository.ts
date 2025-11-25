import { db } from "@/db";
import { trainings, halls, trainers } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";
import { Training, TrainingWithDetails } from "@/types/Training/Training";

export interface CreateTrainingDto {
  trainerId: number;
  hallId: number;
  type: "group" | "individual";
  trainingDate: string;
  startTime: string;
  endTime: string;
  maxParticipants: number;
}

export interface UpdateTrainingDto {
  hallId?: number;
  type?: "group" | "individual";
  trainingDate?: string;
  startTime?: string;
  endTime?: string;
  maxParticipants?: number;
}

export class TrainingRepository extends BaseRepository<any> {
  async findById(id: number): Promise<TrainingWithDetails | null> {
    const [training] = await this.db
      .select({
        training: trainings,
        hall: halls,
        trainer: trainers,
      })
      .from(trainings)
      .leftJoin(halls, eq(halls.id, trainings.hallId))
      .leftJoin(trainers, eq(trainers.id, trainings.trainerId))
      .where(eq(trainings.id, id))
      .limit(1);

    if (!training) {
      return null;
    }

    return {
      id: training.training.id,
      trainerId: training.training.trainerId,
      hallId: training.training.hallId,
      type: training.training.type as "group" | "individual",
      trainingDate: training.training.trainingDate.toString(),
      startTime: training.training.startTime,
      endTime: training.training.endTime,
      maxParticipants: training.training.maxParticipants,
      currentParticipants: training.training.currentParticipants,
      createdAt: training.training.createdAt.toString(),
      hallName: training.hall?.name,
      trainerName: training.trainer?.fullName,
      trainerSpecialization: training.trainer?.specialization,
    };
  }

  async findByTrainerId(trainerId: number): Promise<TrainingWithDetails[]> {
    const trainingsList = await this.db
      .select({
        training: trainings,
        hall: halls,
        trainer: trainers,
      })
      .from(trainings)
      .leftJoin(halls, eq(halls.id, trainings.hallId))
      .leftJoin(trainers, eq(trainers.id, trainings.trainerId))
      .where(eq(trainings.trainerId, trainerId))
      .orderBy(trainings.trainingDate, trainings.startTime);

    return trainingsList.map((item: any) => ({
      id: item.training.id,
      trainerId: item.training.trainerId,
      hallId: item.training.hallId,
      type: item.training.type as "group" | "individual",
      trainingDate: item.training.trainingDate.toString(),
      startTime: item.training.startTime,
      endTime: item.training.endTime,
      maxParticipants: item.training.maxParticipants,
      currentParticipants: item.training.currentParticipants,
      createdAt: item.training.createdAt.toString(),
      hallName: item.hall?.name,
      trainerName: item.trainer?.fullName,
      trainerSpecialization: item.trainer?.specialization,
    }));
  }

  async create(data: CreateTrainingDto): Promise<Training> {
    await this.db.insert(trainings).values({
      trainerId: data.trainerId,
      hallId: data.hallId,
      type: data.type,
      trainingDate: data.trainingDate as any,
      startTime: data.startTime,
      endTime: data.endTime,
      maxParticipants: data.maxParticipants,
      currentParticipants: 0,
    });

    const [created] = await this.db
      .select()
      .from(trainings)
      .where(
        and(
          eq(trainings.trainerId, data.trainerId),
          eq(trainings.trainingDate, data.trainingDate as any),
          eq(trainings.startTime, data.startTime)
        )
      )
      .limit(1);

    return {
      id: created.id,
      trainerId: created.trainerId,
      hallId: created.hallId,
      type: created.type as "group" | "individual",
      trainingDate: created.trainingDate.toString(),
      startTime: created.startTime,
      endTime: created.endTime,
      maxParticipants: created.maxParticipants,
      currentParticipants: created.currentParticipants,
      createdAt: created.createdAt.toString(),
    };
  }

  async update(id: number, data: UpdateTrainingDto): Promise<Training | null> {
    const updateData: any = {};
    if (data.hallId !== undefined) updateData.hallId = data.hallId;
    if (data.type) updateData.type = data.type;
    if (data.trainingDate) updateData.trainingDate = data.trainingDate as any;
    if (data.startTime) updateData.startTime = data.startTime;
    if (data.endTime) updateData.endTime = data.endTime;
    if (data.maxParticipants !== undefined)
      updateData.maxParticipants = data.maxParticipants;

    await this.db.update(trainings).set(updateData).where(eq(trainings.id, id));

    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.db.delete(trainings).where(eq(trainings.id, id));
      return true;
    } catch (error) {
      return false;
    }
  }
  async findAll(): Promise<TrainingWithDetails[]> {
    const trainingsList = await this.db
      .select({
        training: trainings,
        hall: halls,
        trainer: trainers,
      })
      .from(trainings)
      .leftJoin(halls, eq(halls.id, trainings.hallId))
      .leftJoin(trainers, eq(trainers.id, trainings.trainerId))
      .orderBy(trainings.trainingDate, trainings.startTime);

    return trainingsList.map((item: any) => ({
      id: item.training.id,
      trainerId: item.training.trainerId,
      hallId: item.training.hallId,
      type: item.training.type as "group" | "individual",
      trainingDate: item.training.trainingDate.toString(),
      startTime: item.training.startTime,
      endTime: item.training.endTime,
      maxParticipants: item.training.maxParticipants,
      currentParticipants: item.training.currentParticipants,
      createdAt: item.training.createdAt.toString(),
      hallName: item.hall?.name,
      trainerName: item.trainer?.fullName,
      trainerSpecialization: item.trainer?.specialization,
    })) as TrainingWithDetails[];
  }
}
