import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainingService = container.trainingService;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const trainerId = parseInt(id);
    if (isNaN(trainerId)) {
      return NextResponse.json(
        { error: "Невірний ID тренера" },
        { status: 400 }
      );
    }

    const trainings = await trainingService.getTrainingsByTrainerId(trainerId);
    return NextResponse.json(trainings);
  } catch (error) {
    console.error("Помилка отримання тренувань:", error);
    return NextResponse.json(
      { error: "Помилка отримання тренувань" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const trainerId = parseInt(id);
    if (isNaN(trainerId)) {
      return NextResponse.json(
        { error: "Невірний ID тренера" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { hallId, type, trainingDate, startTime, endTime, maxParticipants } =
      body;

    if (!hallId || !type || !trainingDate || !startTime || !endTime) {
      return NextResponse.json(
        { error: "Всі поля обов'язкові" },
        { status: 400 }
      );
    }

    const training = await trainingService.createTraining({
      trainerId,
      hallId: parseInt(hallId),
      type,
      trainingDate,
      startTime,
      endTime,
      maxParticipants: parseInt(maxParticipants) || 1,
    });

    return NextResponse.json(training, { status: 201 });
  } catch (error: any) {
    console.error("Помилка створення тренування:", error);
    return NextResponse.json(
      { error: error.message || "Помилка створення тренування" },
      { status: 500 }
    );
  }
}
