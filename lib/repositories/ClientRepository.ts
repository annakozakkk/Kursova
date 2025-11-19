import { db } from "@/db";
import { clients, memberships, tariffPlans, visits } from "@/db/schema";
import { eq, and, desc, sql } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";
import { ClientDetailsData, ClientListData } from "@/types/Client/Client";

export interface CreateClientDto {
  fullName: string;
  age: number;
  phone: string;
}

export interface UpdateClientDto {
  fullName?: string;
  age?: number;
  phone?: string;
  updatedAt?: Date;
  tariffPlanId?: number;
}

export class ClientRepository extends BaseRepository<any> {
  async findById(id: number): Promise<ClientDetailsData | null> {
    const clientData = await this.db
      .select({
        client: clients,
        membership: memberships,
        tariffPlan: tariffPlans,
      })
      .from(clients)
      .leftJoin(
        memberships,
        and(
          eq(memberships.clientId, clients.id),
          eq(memberships.isActive, true)
        )
      )
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(eq(clients.id, id))
      .limit(1);

    if (clientData.length === 0) {
      return null;
    }

    const recentVisits = await this.db
      .select()
      .from(visits)
      .where(eq(visits.clientId, id))
      .orderBy(desc(visits.visitDate))
      .limit(10);

    return {
      client: {
        id: clientData[0].client.id,
        fullName: clientData[0].client.fullName,
        age: clientData[0].client.age,
        phone: clientData[0].client.phone,
        createdAt: clientData[0].client.createdAt.toString(),
      },
      membership: clientData[0].membership
        ? {
            id: clientData[0].membership.id,
            startDate: clientData[0].membership.startDate.toString(),
            endDate: clientData[0].membership.endDate.toString(),
            isActive: clientData[0].membership.isActive,
          }
        : null,
      tariffPlan: clientData[0].tariffPlan
        ? {
            id: clientData[0].tariffPlan.id,
            name: clientData[0].tariffPlan.name,
            type: clientData[0].tariffPlan.type,
            price: clientData[0].tariffPlan.price,
            durationDays: clientData[0].tariffPlan.durationDays,
          }
        : null,
      visits: recentVisits.map((v: any) => ({
        id: v.id,
        visitDate: v.visitDate.toString(),
      })),
      visitCount: recentVisits.length,
    } as ClientDetailsData;
  }

  async findAll(): Promise<ClientListData[]> {
    const clientsWithData = await this.db
      .select({
        client: clients,
        membership: memberships,
        tariffPlan: tariffPlans,
        visitCount: sql<number>`COUNT(DISTINCT ${visits.id})`.as("visit_count"),
        lastVisitDate: sql<string | null>`MAX(${visits.visitDate})`.as(
          "last_visit_date"
        ),
      })
      .from(clients)
      .leftJoin(
        memberships,
        and(
          eq(memberships.clientId, clients.id),
          eq(memberships.isActive, true)
        )
      )
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .leftJoin(visits, eq(visits.clientId, clients.id))
      .groupBy(clients.id, memberships.id, tariffPlans.id)
      .orderBy(desc(clients.createdAt));

    return clientsWithData.map((item: any) => ({
      id: item.client.id,
      fullName: item.client.fullName,
      age: item.client.age,
      phone: item.client.phone,
      createdAt: item.client.createdAt.toString(),
      membership: item.membership
        ? {
            id: item.membership.id,
            startDate: item.membership.startDate.toString(),
            endDate: item.membership.endDate.toString(),
            isActive: item.membership.isActive,
          }
        : null,
      tariffPlan: item.tariffPlan
        ? {
            id: item.tariffPlan.id,
            name: item.tariffPlan.name,
            type: item.tariffPlan.type,
          }
        : null,
      visitCount: Number(item.visitCount) || 0,
      lastVisitDate: item.lastVisitDate || null,
    }));
  }

  /**
   * Пошук клієнтів за ПІБ або телефоном
   */
  async search(query: string): Promise<any[]> {
    const searchTerm = `%${query.trim()}%`;
    const foundClients = await this.db
      .select({
        client: clients,
        membership: memberships,
        tariffPlan: tariffPlans,
      })
      .from(clients)
      .leftJoin(
        memberships,
        and(
          eq(memberships.clientId, clients.id),
          eq(memberships.isActive, true)
        )
      )
      .leftJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(
        sql`${clients.fullName} LIKE ${searchTerm} OR ${clients.phone} LIKE ${searchTerm}`
      )
      .limit(10);

    return foundClients.map((item: any) => ({
      id: item.client.id,
      fullName: item.client.fullName,
      age: item.client.age,
      phone: item.client.phone,
      membership: item.membership
        ? {
            id: item.membership.id,
            isActive: item.membership.isActive,
            endDate: item.membership.endDate.toString(),
          }
        : null,
      tariffPlan: item.tariffPlan
        ? {
            id: item.tariffPlan.id,
            name: item.tariffPlan.name,
          }
        : null,
    }));
  }

  async create(data: CreateClientDto): Promise<any> {
    const existing = await this.db
      .select()
      .from(clients)
      .where(eq(clients.phone, data.phone))
      .limit(1);

    if (existing.length > 0) {
      throw new Error("Клієнт з таким телефоном вже існує");
    }

    await this.db.insert(clients).values({
      fullName: data.fullName,
      age: data.age,
      phone: data.phone,
    });

    const [created] = await this.db
      .select()
      .from(clients)
      .where(eq(clients.phone, data.phone))
      .limit(1);

    return created;
  }

  async update(id: number, data: UpdateClientDto): Promise<any> {
    const updateData: any = {};
    if (data.fullName) updateData.fullName = data.fullName;
    if (data.age !== undefined) updateData.age = data.age;
    if (data.phone) {
      const existing = await this.db
        .select()
        .from(clients)
        .where(eq(clients.phone, data.phone))
        .limit(1);

      if (existing.length > 0 && existing[0].id !== id) {
        throw new Error("Клієнт з таким телефоном вже існує");
      }
      updateData.phone = data.phone;
    }

    if (data.updatedAt) updateData.updatedAt = data.updatedAt;

    await this.db.update(clients).set(updateData).where(eq(clients.id, id));

    const [updated] = await this.db
      .select()
      .from(clients)
      .where(eq(clients.id, id))
      .limit(1);

    return updated;
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.db.delete(clients).where(eq(clients.id, id));
      return true;
    } catch (error) {
      return false;
    }
  }
}
