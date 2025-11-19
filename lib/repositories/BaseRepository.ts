import { db } from "@/db";
import { MySqlDatabase } from "drizzle-orm/mysql-core";

export abstract class BaseRepository<T> {
  protected db: MySqlDatabase<any, any, any, any>;

  constructor() {
    this.db = db;
  }

  abstract findById(id: number): Promise<T | null>;
  abstract findAll(): Promise<T[]>;
  abstract create(data: Partial<T>): Promise<T>;
  abstract update(id: number, data: Partial<T>): Promise<T>;
  abstract delete(id: number): Promise<boolean>;
}
