import { relations } from "drizzle-orm";
import {
  clients,
  memberships,
  visits,
  trainingBookings,
  notifications,
  tariffPlans,
  trainerSchedules,
  trainings,
  halls,
  payments,
  trainers,
} from "./schema";

// ===== RELATIONS =====

export const clientsRelations = relations(clients, ({ many, one }: any) => ({
  memberships: many(memberships),
  visits: many(visits),
  trainingBookings: many(trainingBookings),
  notifications: many(notifications),
}));

export const tariffPlansRelations = relations(tariffPlans, ({ many }: any) => ({
  memberships: many(memberships),
}));

export const membershipsRelations = relations(
  memberships,
  ({ one, many }: any) => ({
    client: one(clients, {
      fields: [memberships.clientId],
      references: [clients.id],
    }),
    tariffPlan: one(tariffPlans, {
      fields: [memberships.tariffPlanId],
      references: [tariffPlans.id],
    }),
    payments: many(payments),
    notifications: many(notifications),
  })
);

export const visitsRelations = relations(visits, ({ one }: any) => ({
  client: one(clients, {
    fields: [visits.clientId],
    references: [clients.id],
  }),
}));

export const trainersRelations = relations(trainers, ({ many }: any) => ({
  schedules: many(trainerSchedules),
  trainings: many(trainings),
}));

export const trainerSchedulesRelations = relations(
  trainerSchedules,
  ({ one }: any) => ({
    trainer: one(trainers, {
      fields: [trainerSchedules.trainerId],
      references: [trainers.id],
    }),
  })
);

export const hallsRelations = relations(halls, ({ many }: any) => ({
  trainings: many(trainings),
}));

export const trainingsRelations = relations(
  trainings,
  ({ one, many }: any) => ({
    trainer: one(trainers, {
      fields: [trainings.trainerId],
      references: [trainers.id],
    }),
    hall: one(halls, {
      fields: [trainings.hallId],
      references: [halls.id],
    }),
    bookings: many(trainingBookings),
  })
);

export const trainingBookingsRelations = relations(
  trainingBookings,
  ({ one }: any) => ({
    training: one(trainings, {
      fields: [trainingBookings.trainingId],
      references: [trainings.id],
    }),
    client: one(clients, {
      fields: [trainingBookings.clientId],
      references: [clients.id],
    }),
  })
);

export const paymentsRelations = relations(payments, ({ one }: any) => ({
  membership: one(memberships, {
    fields: [payments.membershipId],
    references: [memberships.id],
  }),
}));

export const notificationsRelations = relations(
  notifications,
  ({ one }: any) => ({
    client: one(clients, {
      fields: [notifications.clientId],
      references: [clients.id],
    }),
    membership: one(memberships, {
      fields: [notifications.membershipId],
      references: [memberships.id],
    }),
  })
);
