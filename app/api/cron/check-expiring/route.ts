import { NextResponse } from "next/server";
import { container } from "@/lib/di/Container";
import { db } from "@/db";
import { memberships, clients, tariffPlans } from "@/db/schema";
import { eq, and, lte, gt } from "drizzle-orm";

export async function GET() {
  try {
    const notificationService = container.notificationService;
    const notificationRepository = container.notificationRepository;

    // 1. Find memberships expiring in the next 3 days
    const today = new Date();
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(today.getDate() + 3);

    // Convert dates to strings for comparison (YYYY-MM-DD)
    const todayStr = today.toISOString().split("T")[0];
    const threeDaysFromNowStr = threeDaysFromNow.toISOString().split("T")[0];

    // Query for expiring memberships
    // We want memberships where end_date is between today and 3 days from now
    // AND is_active is true
    const expiringMemberships = await db
      .select({
        membershipId: memberships.id,
        clientId: memberships.clientId,
        endDate: memberships.endDate,
        clientName: clients.fullName,
        clientEmail: clients.email,
        tariffName: tariffPlans.name,
      })
      .from(memberships)
      .innerJoin(clients, eq(memberships.clientId, clients.id))
      .innerJoin(tariffPlans, eq(memberships.tariffPlanId, tariffPlans.id))
      .where(
        and(
          eq(memberships.isActive, true),
          lte(memberships.endDate, threeDaysFromNow),
          gt(memberships.endDate, today)
        )
      );

    let sentCount = 0;

    for (const membership of expiringMemberships) {
      // 2. Check if we already sent a notification for this expiration recently
      // We check if a notification of type 'expiration_warning' was sent in the last 7 days
      const existingNotification =
        await notificationRepository.findRecentNotification(
          membership.clientId,
          "expiration_warning",
          7
        );

      if (!existingNotification) {
        // Calculate days left
        const endDate = new Date(membership.endDate);
        const daysLeft = Math.ceil(
          (endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (membership.clientEmail) {
          // 3. Send notification
          await notificationService.sendExpirationNotification(
            membership.clientEmail,
            membership.clientName,
            daysLeft,
            membership.clientId,
            membership.membershipId
          );
          sentCount++;
        } else {
          console.log(
            `[SKIP] Client ${membership.clientName} (ID: ${membership.clientId}) has no email.`
          );
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: `Processed ${expiringMemberships.length} expiring memberships. Sent ${sentCount} notifications.`,
      sentCount,
    });
  } catch (error: any) {
    console.error("Error in check-expiring cron:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error), stack: error.stack },
      { status: 500 }
    );
  }
}
