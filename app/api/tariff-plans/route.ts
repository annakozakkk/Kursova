import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const tariffPlanService = container.tariffPlanService;

export async function GET(request: NextRequest) {
  try {
    const allTariffPlans = await tariffPlanService.getAllTariffPlans();

    return NextResponse.json(allTariffPlans);
  } catch (error) {
    console.error("Помилка отримання тарифних планів:", error);
    return NextResponse.json(
      { error: "Помилка отримання тарифних планів" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, type, price, durationDays } = body;

    if (!name || !type || !price || !durationDays) {
      return NextResponse.json(
        { error: "Всі поля обов'язкові: name, type, price, durationDays" },
        { status: 400 }
      );
    }

    const createdPlan = await tariffPlanService.createTariffPlan({
      name,
      type,
      price: typeof price === "number" ? price : parseFloat(String(price)),
      durationDays:
        typeof durationDays === "number"
          ? durationDays
          : parseInt(String(durationDays)),
    });

    return NextResponse.json(createdPlan, { status: 201 });
  } catch (error: any) {
    console.error("Помилка створення тарифного плану:", error);
    return NextResponse.json(
      {
        error: error.message || "Помилка створення тарифного плану",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 400 }
    );
  }
}
