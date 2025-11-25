import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainingService = container.trainingService;

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; trainingId: string }> }
) {
  try {
    const { id, trainingId } = await params;
    const trainerId = parseInt(id);
    const trainingIdNum = parseInt(trainingId);

    if (isNaN(trainerId) || isNaN(trainingIdNum)) {
      return NextResponse.json(
        { error: "Невірний ID тренера або тренування" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { hallId, type, trainingDate, startTime, endTime, maxParticipants } =
      body;

    const updateData: any = {};
    if (hallId !== undefined) updateData.hallId = parseInt(hallId);
    if (type) updateData.type = type;
    if (trainingDate) updateData.trainingDate = trainingDate;
    if (startTime) updateData.startTime = startTime;
    if (endTime) updateData.endTime = endTime;
    if (maxParticipants !== undefined)
      updateData.maxParticipants = parseInt(maxParticipants);

    const training = await trainingService.updateTraining(
      trainingIdNum,
      updateData
    );

    if (!training) {
      return NextResponse.json(
        { error: "Тренування не знайдено" },
        { status: 404 }
      );
    }

    return NextResponse.json(training);
  } catch (error: any) {
    console.error("Помилка оновлення тренування:", error);
    return NextResponse.json(
      { error: error.message || "Помилка оновлення тренування" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; trainingId: string }> }
) {
  try {
    const { id, trainingId } = await params;
    const trainerId = parseInt(id);
    const trainingIdNum = parseInt(trainingId);

    if (isNaN(trainerId) || isNaN(trainingIdNum)) {
      return NextResponse.json(
        { error: "Невірний ID тренера або тренування" },
        { status: 400 }
      );
    }

    const deleted = await trainingService.deleteTraining(trainingIdNum);
    if (!deleted) {
      return NextResponse.json(
        { error: "Тренування не знайдено" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Тренування видалено успішно" });
  } catch (error) {
    console.error("Помилка видалення тренування:", error);
    return NextResponse.json(
      { error: "Помилка видалення тренування" },
      { status: 500 }
    );
  }
}

