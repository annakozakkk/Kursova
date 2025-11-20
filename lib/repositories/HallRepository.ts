import { db } from "@/db";
import { halls } from "@/db/schema";
import { eq } from "drizzle-orm";
import { BaseRepository } from "./BaseRepository";
import { Hall, HallListData } from "@/types/Hall/Hall";

export class HallRepository extends BaseRepository<any> {
  async findById(id: number): Promise<Hall | null> {
    const [hall] = await this.db
      .select()
      .from(halls)
      .where(eq(halls.id, id))
      .limit(1);

    return hall || null;
  }

  async findAll(): Promise<HallListData[]> {
    return await this.db.select().from(halls);
  }
}

