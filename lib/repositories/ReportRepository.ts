import { db } from "@/db";
import { clients, visits, payments, memberships, trainings, trainingBookings, trainers, halls, tariffPlans } from "@/db/schema";
import { sql, eq, and, gte, lte, count } from "drizzle-orm";

export class ReportRepository {
  async getClientsWithVisitActivity() {
    const result = await db
      .select({
        clientId: clients.id,
        fullName: clients.fullName,
        phone: clients.phone,
        email: clients.email,
        visitCount: count(visits.id),
      })
      .from(clients)
      .leftJoin(visits, eq(clients.id, visits.clientId))
      .groupBy(clients.id, clients.fullName, clients.phone, clients.email)
      .orderBy(sql`${count(visits.id)} DESC`);

    return result;
  }

  async getRevenueByPeriod(startDate: Date, endDate: Date) {
    // Calculate revenue from memberships created in this period
    const result = await db
      .select({
        totalRevenue: sql<number>`COALESCE(SUM(${tariffPlans.price}), 0)`,
        membershipCount: count(memberships.id),
      })
      .from(memberships)
      .innerJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(
        and(
          gte(memberships.createdAt, startDate),
          lte(memberships.createdAt, endDate)
        )
      );

    return result[0];
  }

  async getRevenueByMonth(year: number, month: number) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);
    return this.getRevenueByPeriod(startDate, endDate);
  }

  async getRevenueByYear(year: number) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31, 23, 59, 59);
    return this.getRevenueByPeriod(startDate, endDate);
  }

  async getTrainerUtilization(date: Date) {
    const dateStr = date.toISOString().split("T")[0];

    const result = await db
      .select({
        trainerId: trainers.id,
        trainerName: trainers.fullName,
        specialization: trainers.specialization,
        trainingCount: count(trainings.id),
        totalParticipants: sql<number>`COALESCE(SUM(${trainings.currentParticipants}), 0)`,
      })
      .from(trainers)
      .leftJoin(trainings, and(
        eq(trainers.id, trainings.trainerId),
        sql`DATE(${trainings.trainingDate}) = ${dateStr}`
      ))
      .groupBy(trainers.id, trainers.fullName, trainers.specialization)
      .orderBy(sql`${count(trainings.id)} DESC`);

    return result;
  }

  async getHallUtilization(date: Date) {
    const dateStr = date.toISOString().split("T")[0];

    const result = await db
      .select({
        hallId: halls.id,
        hallName: halls.name,
        capacity: halls.capacity,
        trainingCount: count(trainings.id),
        totalParticipants: sql<number>`COALESCE(SUM(${trainings.currentParticipants}), 0)`,
      })
      .from(halls)
      .leftJoin(trainings, and(
        eq(halls.id, trainings.hallId),
        sql`DATE(${trainings.trainingDate}) = ${dateStr}`
      ))
      .groupBy(halls.id, halls.name, halls.capacity)
      .orderBy(sql`${count(trainings.id)} DESC`);

    return result;
  }
}
