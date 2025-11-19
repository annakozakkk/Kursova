import { db } from "@/db";
import { tariffPlans } from "@/db/schema";
import { eq } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";

export interface CreateTariffPlanDto {
  name: string;
  type: "single" | "monthly" | "yearly" | "quarterly";
  price: number;
  durationDays: number;
}

/**
 * Repository Pattern для тарифних планів
 */
export class TariffPlanRepository extends BaseRepository<any> {
  async findById(id: number): Promise<any | null> {
    const [plan] = await this.db
      .select()
      .from(tariffPlans)
      .where(eq(tariffPlans.id, id))
      .limit(1);

    return plan || null;
  }

  async findAll(): Promise<any[]> {
    return await this.db.select().from(tariffPlans);
  }

  async create(data: CreateTariffPlanDto): Promise<any> {
    // Перевірка унікальності назви
    const existing = await this.db
      .select()
      .from(tariffPlans)
      .where(eq(tariffPlans.name, data.name))
      .limit(1);

    if (existing.length > 0) {
      throw new Error("Тарифний план з такою назвою вже існує");
    }

    await this.db.insert(tariffPlans).values({
      name: data.name,
      type: data.type,
      price: data.price.toString(),
      durationDays: data.durationDays,
    });

    const [created] = await this.db
      .select()
      .from(tariffPlans)
      .where(eq(tariffPlans.name, data.name))
      .limit(1);

    return created;
  }

  async update(id: number, data: Partial<CreateTariffPlanDto>): Promise<any> {
    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.type) updateData.type = data.type;
    if (data.price !== undefined) updateData.price = data.price.toString();
    if (data.durationDays !== undefined)
      updateData.durationDays = data.durationDays;

    await this.db
      .update(tariffPlans)
      .set(updateData)
      .where(eq(tariffPlans.id, id));

    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.db.delete(tariffPlans).where(eq(tariffPlans.id, id));
      return true;
    } catch (error) {
      return false;
    }
  }
}

