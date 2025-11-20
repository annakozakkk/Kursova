import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainerService = container.trainerService;

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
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

    const trainer = await trainerService.getTrainerDetails(trainerId);
    if (!trainer) {
      return NextResponse.json(
        { error: "Тренер не знайдено" },
        { status: 404 }
      );
    }

    return NextResponse.json(trainer);
  } catch (error) {
    console.error("Помилка отримання тренера:", error);
    return NextResponse.json(
      { error: "Помилка отримання тренера" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const trainerId = parseInt(params.id);
    if (isNaN(trainerId)) {
      return NextResponse.json(
        { error: "Невірний ID тренера" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { fullName, specialization, phone, email } = body;

    const trainer = await trainerService.updateTrainer(trainerId, {
      fullName,
      specialization,
      phone,
      email,
    });

    if (!trainer) {
      return NextResponse.json(
        { error: "Тренер не знайдено" },
        { status: 404 }
      );
    }

    return NextResponse.json(trainer);
  } catch (error: any) {
    console.error("Помилка оновлення тренера:", error);
    return NextResponse.json(
      { error: error.message || "Помилка оновлення тренера" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const trainerId = parseInt(params.id);
    if (isNaN(trainerId)) {
      return NextResponse.json(
        { error: "Невірний ID тренера" },
        { status: 400 }
      );
    }

    const deleted = await trainerService.deleteTrainer(trainerId);
    if (!deleted) {
      return NextResponse.json(
        { error: "Тренер не знайдено" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Тренер видалено успішно" });
  } catch (error) {
    console.error("Помилка видалення тренера:", error);
    return NextResponse.json(
      { error: "Помилка видалення тренера" },
      { status: 500 }
    );
  }
}
