import { db } from "@/db";
import { memberships, clients, tariffPlans } from "@/db/schema";
import { eq, and, gte, sql, desc } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";

export interface CreateMembershipDto {
  clientId: number;
  tariffPlanId: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  createdAt?: Date;
}

export class MembershipRepository extends BaseRepository<any> {
  async findById(id: number): Promise<any | null> {
    const [membership] = await this.db
      .select({
        membership: memberships,
        client: clients,
        tariffPlan: tariffPlans,
      })
      .from(memberships)
      .innerJoin(clients, eq(memberships.clientId, clients.id))
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(eq(memberships.id, id))
      .limit(1);

    return membership || null;
  }

  async findActiveByClientId(clientId: number): Promise<any | null> {
    const [membership] = await this.db
      .select({
        membership: memberships,
        tariffPlan: tariffPlans,
      })
      .from(memberships)
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(
        and(
          eq(memberships.clientId, clientId),
          eq(memberships.isActive, true),
          sql`${memberships.endDate} >= CURDATE()`
        )
      )
      .limit(1);

    return membership || null;
  }

  async findByClientId(clientId: number): Promise<any | null> {
    const [membership] = await this.db
      .select({
        membership: memberships,
        tariffPlan: tariffPlans,
      })
      .from(memberships)
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(eq(memberships.clientId, clientId))
      .orderBy(desc(memberships.createdAt))
      .limit(1);

    return membership || null;
  }

  async findAll(): Promise<any[]> {
    return await this.db
      .select({
        membership: memberships,
        client: clients,
        tariffPlan: tariffPlans,
      })
      .from(memberships)
      .innerJoin(clients, eq(memberships.clientId, clients.id))
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id));
  }

  async create(data: CreateMembershipDto): Promise<any> {
    await this.db
      .update(memberships)
      .set({ isActive: false })
      .where(
        and(
          eq(memberships.clientId, data.clientId),
          eq(memberships.isActive, true)
        )
      );

    await this.db.insert(memberships).values({
      clientId: data.clientId,
      tariffPlanId: data.tariffPlanId,
      startDate: data.startDate.toISOString().split("T")[0] as any,
      endDate: data.endDate.toISOString().split("T")[0] as any,
      isActive: data.isActive,
      createdAt: new Date(),
    });

    return this.findActiveByClientId(data.clientId);
  }

  async update(
    id: number,
    data: Partial<CreateMembershipDto & { isActive?: boolean }>
  ): Promise<any> {
    const updateData: any = {};
    if (data.tariffPlanId) updateData.tariffPlanId = data.tariffPlanId;
    if (data.startDate)
      updateData.startDate = data.startDate.toISOString().split("T")[0];
    if (data.endDate)
      updateData.endDate = data.endDate.toISOString().split("T")[0];
    if (data.clientId) updateData.clientId = data.clientId;
    if (data.isActive !== undefined) updateData.isActive = data.isActive;

    await this.db
      .update(memberships)
      .set(updateData)
      .where(eq(memberships.id, id));
    return this.findById(id);
  }

  async deactivate(clientId: number): Promise<boolean> {
    try {
      await this.db
        .update(memberships)
        .set({ isActive: false })
        .where(
          and(
            eq(memberships.clientId, clientId),
            eq(memberships.isActive, true)
          )
        );
      return true;
    } catch (error) {
      return false;
    }
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.db.delete(memberships).where(eq(memberships.id, id));
      return true;
    } catch (error) {
      return false;
    }
  }
}
