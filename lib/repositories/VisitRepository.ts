import { db } from "@/db";
import { visits, clients, memberships, tariffPlans } from "@/db/schema";
import { eq, and, sql, desc } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";

export interface CreateVisitDto {
  clientId: number;
  visitDate?: Date;
}

export class VisitRepository extends BaseRepository<any> {
  async findById(id: number): Promise<any | null> {
    const [visit] = await this.db
      .select({
        visit: visits,
        client: clients,
      })
      .from(visits)
      .innerJoin(clients, eq(visits.clientId, clients.id))
      .where(eq(visits.id, id))
      .limit(1);

    return visit || null;
  }

  async findAll(): Promise<any[]> {
    return await this.db
      .select({
        visit: visits,
        client: clients,
      })
      .from(visits)
      .innerJoin(clients, eq(visits.clientId, clients.id))
      .orderBy(desc(visits.visitDate));
  }

  async findToday(): Promise<any[]> {
    return await this.db
      .select({
        visit: visits,
        client: clients,
        membership: memberships,
        tariffPlan: tariffPlans,
      })
      .from(visits)
      .innerJoin(clients, eq(visits.clientId, clients.id))
      .leftJoin(
        memberships,
        and(
          eq(memberships.clientId, clients.id),
          eq(memberships.isActive, true)
        )
      )
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(sql`DATE(${visits.visitDate}) = CURDATE()`)
      .orderBy(desc(visits.visitDate));
  }

  async getTodayStats(): Promise<{
    totalVisits: number;
    uniqueClients: number;
  }> {
    const stats = await this.db
      .select({
        totalVisits: sql<number>`COUNT(${visits.id})`.as("total_visits"),
        uniqueClients: sql<number>`COUNT(DISTINCT ${visits.clientId})`.as(
          "unique_clients"
        ),
      })
      .from(visits)
      .where(sql`DATE(${visits.visitDate}) = CURDATE()`);

    return {
      totalVisits: Number(stats[0]?.totalVisits || 0),
      uniqueClients: Number(stats[0]?.uniqueClients || 0),
    };
  }

  async create(data: CreateVisitDto): Promise<any> {
    await this.db.insert(visits).values({
      clientId: data.clientId,
      visitDate: data.visitDate || new Date(),
    });

    const [created] = await this.db
      .select({
        visit: visits,
        client: clients,
        membership: memberships,
        tariffPlan: tariffPlans,
      })
      .from(visits)
      .innerJoin(clients, eq(visits.clientId, clients.id))
      .leftJoin(
        memberships,
        and(
          eq(memberships.clientId, clients.id),
          eq(memberships.isActive, true)
        )
      )
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(eq(visits.clientId, data.clientId))
      .orderBy(desc(visits.visitDate))
      .limit(1);

    return created;
  }

  async update(id: number, data: Partial<CreateVisitDto>): Promise<any> {
    const updateData: any = {};
    if (data.clientId) updateData.clientId = data.clientId;
    if (data.visitDate) updateData.visitDate = data.visitDate;

    await this.db.update(visits).set(updateData).where(eq(visits.id, id));
    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.db.delete(visits).where(eq(visits.id, id));
      return true;
    } catch (error) {
      return false;
    }
  }
}
