import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainerService = container.trainerService;

export async function GET() {
  try {
    const trainers = await trainerService.getAllTrainers();
    return NextResponse.json(trainers);
  } catch (error) {
    console.error("Помилка отримання тренерів:", error);
    return NextResponse.json(
      { error: "Помилка отримання тренерів" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, specialization, phone, email } = body;

    if (!fullName || !specialization) {
      return NextResponse.json(
        { error: "ПІБ та спеціалізація обов'язкові" },
        { status: 400 }
      );
    }

    const trainer = await trainerService.createTrainer({
      fullName,
      specialization,
      phone,
      email,
    });

    return NextResponse.json(trainer, { status: 201 });
  } catch (error: any) {
    console.error("Помилка створення тренера:", error);
    return NextResponse.json(
      { error: error.message || "Помилка створення тренера" },
      { status: 500 }
    );
  }
}
