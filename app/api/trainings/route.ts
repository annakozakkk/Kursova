import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainingService = container.trainingService;

export async function GET() {
  try {
    const trainings = await trainingService.getAllTrainings();
    return NextResponse.json(trainings);
  } catch (error) {
    console.error("Помилка отримання тренувань:", error);
    return NextResponse.json(
      { error: "Помилка отримання тренувань" },
      { status: 500 }
    );
  }
}

