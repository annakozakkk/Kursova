import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const clientService = container.clientService;

export async function GET() {
  try {
    const clients = await clientService.getAllClients();
    return NextResponse.json(clients);
  } catch (error) {
    console.error("Помилка отримання клієнтів:", error);
    return NextResponse.json(
      { error: "Помилка отримання клієнтів" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, age, phone, tariffPlanId } = body;

    if (!fullName || !age || !phone) {
      return NextResponse.json(
        { error: "ПІБ, вік та телефон обов'язкові" },
        { status: 400 }
      );
    }

    const client = await clientService.createClient(
      { fullName, age: parseInt(age), phone },
      tariffPlanId ? parseInt(tariffPlanId) : undefined
    );

    return NextResponse.json(client, { status: 201 });
  } catch (error: any) {
    console.error("Помилка створення клієнта:", error);
    return NextResponse.json(
      { error: error.message || "Помилка створення клієнта" },
      { status: 500 }
    );
  }
}
