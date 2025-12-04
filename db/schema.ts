import {
  mysqlTable,
  varchar,
  int,
  decimal,
  boolean,
  datetime,
  time,
  date,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const clients = mysqlTable("clients", {
  id: int("id").primaryKey().autoincrement(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  age: int("age").notNull(),
  phone: varchar("phone", { length: 20 }).notNull().unique(),
  email: varchar("email", { length: 255 }),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: datetime("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .$onUpdate(() => sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const tariffPlans = mysqlTable("tariff_plans", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  type: varchar("type", { length: 20 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  durationDays: int("duration_days").notNull(),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const memberships = mysqlTable("memberships", {
  id: int("id").primaryKey().autoincrement(),
  clientId: int("client_id")
    .notNull()
    .references(() => clients.id, { onDelete: "cascade" }),
  tariffPlanId: int("tariff_plan_id")
    .notNull()
    .references(() => tariffPlans.id, { onDelete: "restrict" }),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const visits = mysqlTable("visits", {
  id: int("id").primaryKey().autoincrement(),
  clientId: int("client_id")
    .notNull()
    .references(() => clients.id, { onDelete: "cascade" }),
  visitDate: datetime("visit_date")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const trainers = mysqlTable("trainers", {
  id: int("id").primaryKey().autoincrement(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  specialization: varchar("specialization", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  email: varchar("email", { length: 255 }),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const trainerSchedules = mysqlTable("trainer_schedules", {
  id: int("id").primaryKey().autoincrement(),
  trainerId: int("trainer_id")
    .notNull()
    .references(() => trainers.id, { onDelete: "cascade" }),
  dayOfWeek: int("day_of_week").notNull(),
  startTime: time("start_time").notNull(),
  endTime: time("end_time").notNull(),
});

export const halls = mysqlTable("halls", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  capacity: int("capacity").notNull(),
  description: varchar("description", { length: 500 }),
});

export const trainings = mysqlTable("trainings", {
  id: int("id").primaryKey().autoincrement(),
  trainerId: int("trainer_id")
    .notNull()
    .references(() => trainers.id, { onDelete: "restrict" }),
  hallId: int("hall_id")
    .notNull()
    .references(() => halls.id, { onDelete: "restrict" }),
  type: varchar("type", { length: 20 }).notNull(),
  trainingDate: date("training_date").notNull(),
  startTime: time("start_time").notNull(),
  endTime: time("end_time").notNull(),
  maxParticipants: int("max_participants").default(1).notNull(),
  currentParticipants: int("current_participants").default(0).notNull(),
  createdAt: datetime("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const trainingBookings = mysqlTable("training_bookings", {
  id: int("id").primaryKey().autoincrement(),
  trainingId: int("training_id")
    .notNull()
    .references(() => trainings.id, { onDelete: "cascade" }),
  clientId: int("client_id")
    .notNull()
    .references(() => clients.id, { onDelete: "cascade" }),
  bookingDate: datetime("booking_date")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  status: varchar("status", { length: 20 }).default("confirmed").notNull(),
});

export const payments = mysqlTable("payments", {
  id: int("id").primaryKey().autoincrement(),
  membershipId: int("membership_id").references(() => memberships.id, {
    onDelete: "set null",
  }),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentDate: datetime("payment_date")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  paymentType: varchar("payment_type", { length: 20 }).notNull(),
});

export const notifications = mysqlTable("notifications", {
  id: int("id").primaryKey().autoincrement(),
  clientId: int("client_id")
    .notNull()
    .references(() => clients.id, { onDelete: "cascade" }),
  membershipId: int("membership_id").references(() => memberships.id, {
    onDelete: "set null",
  }),
  message: varchar("message", { length: 500 }).notNull(),
  notificationType: varchar("notification_type", { length: 50 }).notNull(),
  sentAt: datetime("sent_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  isRead: boolean("is_read").default(false).notNull(),
});
