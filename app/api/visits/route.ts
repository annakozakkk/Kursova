import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { visits, clients, memberships, tariffPlans } from "@/db/schema";
import { eq, and, gte, sql, desc } from "drizzle-orm";
import { startOfDay, endOfDay } from "date-fns";

export async function GET(request: NextRequest) {
  try {
    const today = new Date();

    const todayVisits = await db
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
      .where(and(sql`DATE(${visits.visitDate}) = CURDATE()`))
      .orderBy(desc(visits.visitDate));

    const stats = await db
      .select({
        totalVisits: sql<number>`COUNT(${visits.id})`.as("total_visits"),
        uniqueClients: sql<number>`COUNT(DISTINCT ${visits.clientId})`.as(
          "unique_clients"
        ),
      })
      .from(visits)
      .where(sql`DATE(${visits.visitDate}) = CURDATE()`);

    const result = {
      visits: todayVisits.map((item) => ({
        id: item.visit.id,
        clientId: item.visit.clientId,
        visitDate: item.visit.visitDate,
        client: {
          id: item.client.id,
          fullName: item.client.fullName,
          phone: item.client.phone,
        },
        membership: item.membership
          ? {
              id: item.membership.id,
              isActive: item.membership.isActive,
              endDate: item.membership.endDate,
            }
          : null,
        tariffPlan: item.tariffPlan
          ? {
              id: item.tariffPlan.id,
              name: item.tariffPlan.name,
            }
          : null,
      })),
      stats: {
        totalVisits: Number(stats[0]?.totalVisits || 0),
        uniqueClients: Number(stats[0]?.uniqueClients || 0),
      },
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Помилка отримання відвідувань:", error);
    return NextResponse.json(
      { error: "Помилка отримання відвідувань" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { clientId } = body;

    if (!clientId) {
      return NextResponse.json(
        { error: "clientId є обов'язковим" },
        { status: 400 }
      );
    }

    const client = await db
      .select()
      .from(clients)
      .where(eq(clients.id, clientId))
      .limit(1);

    if (client.length === 0) {
      return NextResponse.json(
        { error: "Клієнт не знайдено" },
        { status: 404 }
      );
    }

    const activeMembership = await db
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

    const hasActiveMembership = activeMembership.length > 0;

    await db.insert(visits).values({
      clientId: clientId,
      visitDate: new Date(),
    });

    const createdVisit = await db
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
      .where(eq(visits.clientId, clientId))
      .orderBy(desc(visits.visitDate))
      .limit(1);

    const result = {
      id: createdVisit[0].visit.id,
      clientId: createdVisit[0].visit.clientId,
      visitDate: createdVisit[0].visit.visitDate,
      client: {
        id: createdVisit[0].client.id,
        fullName: createdVisit[0].client.fullName,
        phone: createdVisit[0].client.phone,
      },
      membership: createdVisit[0].membership
        ? {
            id: createdVisit[0].membership.id,
            isActive: createdVisit[0].membership.isActive,
            endDate: createdVisit[0].membership.endDate,
          }
        : null,
      tariffPlan: createdVisit[0].tariffPlan
        ? {
            id: createdVisit[0].tariffPlan.id,
            name: createdVisit[0].tariffPlan.name,
          }
        : null,
      hasActiveMembership,
    };

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Помилка реєстрації відвідування:", error);
    return NextResponse.json(
      { error: "Помилка реєстрації відвідування" },
      { status: 500 }
    );
  }
}
