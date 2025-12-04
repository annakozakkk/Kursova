import "dotenv/config";
import { db } from "@/db";
import { clients, memberships, tariffPlans, notifications } from "@/db/schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("Seeding test data for notifications...");

  // 1. Clean up existing test data
  await db.delete(clients).where(sql`${clients.phone} = '555-0101'`);

  // 2. Create a test tariff plan
  const [tariffResult] = await db.insert(tariffPlans).values({
    name: "Test Plan",
    type: "monthly",
    price: "100.00",
    durationDays: 30,
  });
  const tariffId = tariffResult.insertId;

  // 2. Create a test client with email
  const [clientResult] = await db.insert(clients).values({
    fullName: "Notification Tester",
    age: 25,
    phone: "555-0101",
    email: "test@example.com", // This will be logged to console in dev mode
  });
  const clientId = clientResult.insertId;

  // 3. Create a membership expiring in 2 days
  const today = new Date();
  const startDate = new Date();
  startDate.setDate(today.getDate() - 28); // Started 28 days ago
  const endDate = new Date();
  endDate.setDate(today.getDate() + 2); // Expires in 2 days

  await db.insert(memberships).values({
    clientId: clientId,
    tariffPlanId: tariffId,
    startDate: startDate, // Pass Date object directly
    endDate: endDate, // Pass Date object directly
    isActive: true,
  });

  console.log(`Created client (ID: ${clientId}) with expiring membership.`);
  console.log("Run the API route to test notifications.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
