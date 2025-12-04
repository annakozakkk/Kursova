import { db } from "@/db";
import { notifications } from "@/db/schema";
import { eq, and, gt } from "drizzle-orm";

export interface CreateNotificationDto {
  clientId: number;
  membershipId?: number;
  message: string;
  notificationType: string;
}

export class NotificationRepository {
  async create(data: CreateNotificationDto) {
    return await db.insert(notifications).values(data);
  }

  async findRecentNotification(
    clientId: number,
    notificationType: string,
    days: number = 7
  ) {
    const dateThreshold = new Date();
    dateThreshold.setDate(dateThreshold.getDate() - days);

    const result = await db
      .select()
      .from(notifications)
      .where(
        and(
          eq(notifications.clientId, clientId),
          eq(notifications.notificationType, notificationType),
          gt(notifications.sentAt, dateThreshold)
        )
      )
      .limit(1);

    return result[0];
  }
}
