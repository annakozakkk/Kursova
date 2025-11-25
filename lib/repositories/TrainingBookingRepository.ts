import { db } from "@/db";
import { trainingBookings, trainings, clients } from "@/db/schema";
import { eq, and, sql, count } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";

export interface TrainingBookingWithClient extends TrainingBooking {
  clientName?: string;
  clientPhone?: string;
}

export interface CreateTrainingBookingDto {
  trainingId: number;
  clientId: number;
  status?: string;
}

export interface TrainingBooking {
  id: number;
  trainingId: number;
  clientId: number;
  bookingDate: string;
  status: string;
}

export class TrainingBookingRepository extends BaseRepository<any> {
  async findById(id: number): Promise<TrainingBooking | null> {
    const [booking] = await this.db
      .select()
      .from(trainingBookings)
      .where(eq(trainingBookings.id, id))
      .limit(1);

    if (!booking) {
      return null;
    }

    return {
      id: booking.id,
      trainingId: booking.trainingId,
      clientId: booking.clientId,
      bookingDate: booking.bookingDate.toString(),
      status: booking.status,
    };
  }

  async findByTrainingId(
    trainingId: number
  ): Promise<TrainingBookingWithClient[]> {
    const bookings = await this.db
      .select({
        booking: trainingBookings,
        client: clients,
      })
      .from(trainingBookings)
      .leftJoin(clients, eq(clients.id, trainingBookings.clientId))
      .where(
        and(
          eq(trainingBookings.trainingId, trainingId),
          eq(trainingBookings.status, "confirmed")
        )
      );

    return bookings.map((item: any) => ({
      id: item.booking.id,
      trainingId: item.booking.trainingId,
      clientId: item.booking.clientId,
      bookingDate: item.booking.bookingDate.toString(),
      status: item.booking.status,
      clientName: item.client?.fullName,
      clientPhone: item.client?.phone,
    }));
  }

  async findByClientId(clientId: number): Promise<TrainingBooking[]> {
    const bookings = await this.db
      .select()
      .from(trainingBookings)
      .where(eq(trainingBookings.clientId, clientId))
      .orderBy(trainingBookings.bookingDate);

    return bookings.map((booking) => ({
      id: booking.id,
      trainingId: booking.trainingId,
      clientId: booking.clientId,
      bookingDate: booking.bookingDate.toString(),
      status: booking.status,
    }));
  }

  async countConfirmedByTrainingId(trainingId: number): Promise<number> {
    const [result] = await this.db
      .select({ count: count() })
      .from(trainingBookings)
      .where(
        and(
          eq(trainingBookings.trainingId, trainingId),
          eq(trainingBookings.status, "confirmed")
        )
      );

    return result?.count || 0;
  }

  async checkClientBooking(
    trainingId: number,
    clientId: number
  ): Promise<boolean> {
    const [booking] = await this.db
      .select()
      .from(trainingBookings)
      .where(
        and(
          eq(trainingBookings.trainingId, trainingId),
          eq(trainingBookings.clientId, clientId),
          eq(trainingBookings.status, "confirmed")
        )
      )
      .limit(1);

    return !!booking;
  }

  async create(data: CreateTrainingBookingDto): Promise<TrainingBooking> {
    await this.db.insert(trainingBookings).values({
      trainingId: data.trainingId,
      clientId: data.clientId,
      status: data.status || "confirmed",
    });

    const [created] = await this.db
      .select()
      .from(trainingBookings)
      .where(
        and(
          eq(trainingBookings.trainingId, data.trainingId),
          eq(trainingBookings.clientId, data.clientId)
        )
      )
      .orderBy(sql`${trainingBookings.bookingDate} DESC`)
      .limit(1);

    return {
      id: created.id,
      trainingId: created.trainingId,
      clientId: created.clientId,
      bookingDate: created.bookingDate.toString(),
      status: created.status,
    };
  }

  async updateStatus(
    bookingId: number,
    status: string
  ): Promise<TrainingBooking | null> {
    await this.db
      .update(trainingBookings)
      .set({ status })
      .where(eq(trainingBookings.id, bookingId));

    return this.findById(bookingId);
  }

  async delete(bookingId: number): Promise<boolean> {
    try {
      await this.db
        .delete(trainingBookings)
        .where(eq(trainingBookings.id, bookingId));
      return true;
    } catch (error) {
      return false;
    }
  }

  async updateTrainingParticipants(trainingId: number): Promise<void> {
    const confirmedCount = await this.countConfirmedByTrainingId(trainingId);

    await this.db
      .update(trainings)
      .set({ currentParticipants: confirmedCount })
      .where(eq(trainings.id, trainingId));
  }
  async findAll(): Promise<TrainingBooking[]> {
    const bookings = await this.db
      .select()
      .from(trainingBookings)
      .orderBy(trainingBookings.bookingDate);

    return bookings.map((booking) => ({
      id: booking.id,
      trainingId: booking.trainingId,
      clientId: booking.clientId,
      bookingDate: booking.bookingDate.toString(),
      status: booking.status,
    }));
  }
  async update(id: number, data: any): Promise<TrainingBooking | null> {
    await this.db
      .update(trainingBookings)
      .set(data)
      .where(eq(trainingBookings.id, id));
    return this.findById(id);
  }
}
