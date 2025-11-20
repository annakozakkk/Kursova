import { db } from "@/db";
import { trainers, trainerSchedules } from "@/db/schema";
import { eq, sql, and } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";
import {
  TrainerDetailsData,
  TrainerListData,
  TrainerSchedule,
} from "@/types/Trainer/Trainer";

export interface CreateTrainerDto {
  fullName: string;
  specialization: string;
  phone?: string;
  email?: string;
}

export interface UpdateTrainerDto {
  fullName?: string;
  specialization?: string;
  phone?: string;
  email?: string;
}

export interface CreateScheduleDto {
  trainerId: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface UpdateScheduleDto {
  dayOfWeek?: number;
  startTime?: string;
  endTime?: string;
}

export class TrainerRepository extends BaseRepository<any> {
  async findById(id: number): Promise<TrainerDetailsData | null> {
    const [trainerData] = await this.db
      .select()
      .from(trainers)
      .where(eq(trainers.id, id))
      .limit(1);

    if (!trainerData) {
      return null;
    }

    return {
      trainer: {
        id: trainerData.id,
        fullName: trainerData.fullName,
        specialization: trainerData.specialization,
        phone: trainerData.phone,
        email: trainerData.email,
        createdAt: trainerData.createdAt.toString(),
      },
    };
  }

  async findAll(): Promise<TrainerListData[]> {
    const trainersWithSchedules = await this.db
      .select({
        trainer: trainers,
        scheduleCount: sql<number>`COUNT(${trainerSchedules.id})`.as(
          "schedule_count"
        ),
      })
      .from(trainers)
      .leftJoin(trainerSchedules, eq(trainerSchedules.trainerId, trainers.id))
      .groupBy(trainers.id)
      .orderBy(trainers.createdAt);

    return trainersWithSchedules.map((item: any) => ({
      id: item.trainer.id,
      fullName: item.trainer.fullName,
      specialization: item.trainer.specialization,
      phone: item.trainer.phone,
      email: item.trainer.email,
      createdAt: item.trainer.createdAt.toString(),
      scheduleCount: Number(item.scheduleCount) || 0,
    }));
  }

  async create(data: CreateTrainerDto): Promise<any> {
    await this.db.insert(trainers).values({
      fullName: data.fullName,
      specialization: data.specialization,
      phone: data.phone || null,
      email: data.email || null,
    });

    const [created] = await this.db
      .select()
      .from(trainers)
      .where(eq(trainers.fullName, data.fullName))
      .limit(1);

    return created;
  }

  async update(id: number, data: UpdateTrainerDto): Promise<any> {
    const updateData: any = {};
    if (data.fullName) updateData.fullName = data.fullName;
    if (data.specialization) updateData.specialization = data.specialization;
    if (data.phone !== undefined) updateData.phone = data.phone || null;
    if (data.email !== undefined) updateData.email = data.email || null;

    await this.db.update(trainers).set(updateData).where(eq(trainers.id, id));

    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    await this.db.delete(trainers).where(eq(trainers.id, id));
    return true;
  }

  async getSchedulesByTrainerId(trainerId: number): Promise<TrainerSchedule[]> {
    const schedules = await this.db
      .select()
      .from(trainerSchedules)
      .where(eq(trainerSchedules.trainerId, trainerId))
      .orderBy(trainerSchedules.dayOfWeek);

    return schedules.map((schedule: any) => ({
      id: schedule.id,
      trainerId: schedule.trainerId,
      dayOfWeek: schedule.dayOfWeek,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
    }));
  }

  async addSchedule(data: CreateScheduleDto): Promise<TrainerSchedule> {
    const trainer = await this.findById(data.trainerId);
    if (!trainer) {
      throw new Error("Тренер не знайдено");
    }

    const existing = await this.db
      .select()
      .from(trainerSchedules)
      .where(
        and(
          eq(trainerSchedules.trainerId, data.trainerId),
          eq(trainerSchedules.dayOfWeek, data.dayOfWeek)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      throw new Error("Графік на цей день вже існує");
    }

    await this.db.insert(trainerSchedules).values({
      trainerId: data.trainerId,
      dayOfWeek: data.dayOfWeek,
      startTime: data.startTime,
      endTime: data.endTime,
    });

    const [created] = await this.db
      .select()
      .from(trainerSchedules)
      .where(
        and(
          eq(trainerSchedules.trainerId, data.trainerId),
          eq(trainerSchedules.dayOfWeek, data.dayOfWeek)
        )
      )
      .limit(1);

    return {
      id: created.id,
      trainerId: created.trainerId,
      dayOfWeek: created.dayOfWeek,
      startTime: created.startTime,
      endTime: created.endTime,
    };
  }

  async updateSchedule(
    scheduleId: number,
    data: UpdateScheduleDto
  ): Promise<TrainerSchedule> {
    const updateData: any = {};
    if (data.dayOfWeek !== undefined) updateData.dayOfWeek = data.dayOfWeek;
    if (data.startTime) updateData.startTime = data.startTime;
    if (data.endTime) updateData.endTime = data.endTime;

    await this.db
      .update(trainerSchedules)
      .set(updateData)
      .where(eq(trainerSchedules.id, scheduleId));

    const [updated] = await this.db
      .select()
      .from(trainerSchedules)
      .where(eq(trainerSchedules.id, scheduleId))
      .limit(1);

    if (!updated) {
      throw new Error("Графік не знайдено");
    }

    return {
      id: updated.id,
      trainerId: updated.trainerId,
      dayOfWeek: updated.dayOfWeek,
      startTime: updated.startTime,
      endTime: updated.endTime,
    };
  }

  async deleteSchedule(scheduleId: number): Promise<boolean> {
    try {
      await this.db
        .delete(trainerSchedules)
        .where(eq(trainerSchedules.id, scheduleId));
      return true;
    } catch (error) {
      return false;
    }
  }
}
