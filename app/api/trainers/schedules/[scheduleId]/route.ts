import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainerService = container.trainerService;

export async function PUT(
  request: NextRequest,
  { params }: { params: { scheduleId: string } }
) {
  try {
    const { scheduleId: scheduleIdParam } = await params;
    const scheduleIdNum = parseInt(scheduleIdParam);
    if (isNaN(scheduleIdNum)) {
      return NextResponse.json(
        { error: "Невірний ID графіку" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { dayOfWeek, startTime, endTime } = body;

    if (dayOfWeek !== undefined && (dayOfWeek < 0 || dayOfWeek > 6)) {
      return NextResponse.json(
        { error: "День тижня повинен бути від 0 до 6" },
        { status: 400 }
      );
    }

    const schedule = await trainerService.updateSchedule(scheduleIdNum, {
      dayOfWeek: dayOfWeek !== undefined ? parseInt(dayOfWeek) : undefined,
      startTime,
      endTime,
    });

    return NextResponse.json(schedule);
  } catch (error: any) {
    console.error("Помилка оновлення графіку:", error);
    return NextResponse.json(
      { error: error.message || "Помилка оновлення графіку" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { scheduleId: string } }
) {
  try {
    const { scheduleId: scheduleIdParam } = await params;
    const scheduleIdNum = parseInt(scheduleIdParam);
    if (isNaN(scheduleIdNum)) {
      return NextResponse.json(
        { error: "Невірний ID графіку" },
        { status: 400 }
      );
    }

    const deleted = await trainerService.deleteSchedule(scheduleIdNum);
    if (!deleted) {
      return NextResponse.json(
        { error: "Графік не знайдено" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Графік видалено успішно" });
  } catch (error) {
    console.error("Помилка видалення графіку:", error);
    return NextResponse.json(
      { error: "Помилка видалення графіку" },
      { status: 500 }
    );
  }
}
