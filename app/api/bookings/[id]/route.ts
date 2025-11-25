import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainingBookingService = container.trainingBookingService;

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const bookingId = parseInt(id);
    if (isNaN(bookingId)) {
      return NextResponse.json(
        { error: "Невірний ID запису" },
        { status: 400 }
      );
    }

    const deleted = await trainingBookingService.deleteBooking(bookingId);
    if (!deleted) {
      return NextResponse.json({ error: "Запис не знайдено" }, { status: 404 });
    }

    return NextResponse.json({ message: "Запис скасовано успішно" });
  } catch (error: any) {
    console.error("Помилка скасування запису:", error);
    return NextResponse.json(
      { error: error.message || "Помилка скасування запису" },
      { status: 500 }
    );
  }
}
