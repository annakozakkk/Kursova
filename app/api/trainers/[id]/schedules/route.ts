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

    const schedules = await trainerService.getTrainerSchedules(trainerId);
    return NextResponse.json(schedules);
  } catch (error) {
    console.error("Помилка отримання графіку:", error);
    return NextResponse.json(
      { error: "Помилка отримання графіку" },
      { status: 500 }
    );
  }
}

export async function POST(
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

    const body = await request.json();
    const { dayOfWeek, startTime, endTime } = body;

    if (
      dayOfWeek === undefined ||
      dayOfWeek < 0 ||
      dayOfWeek > 6 ||
      !startTime ||
      !endTime
    ) {
      return NextResponse.json(
        {
          error: "День тижня (0-6), час початку та час закінчення обов'язкові",
        },
        { status: 400 }
      );
    }

    const schedule = await trainerService.addSchedule({
      trainerId,
      dayOfWeek: parseInt(dayOfWeek),
      startTime,
      endTime,
    });

    return NextResponse.json(schedule, { status: 201 });
  } catch (error: any) {
    console.error("Помилка створення графіку:", error);
    return NextResponse.json(
      { error: error.message || "Помилка створення графіку" },
      { status: 500 }
    );
  }
}
