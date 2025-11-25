import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const trainingBookingService = container.trainingBookingService;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const trainingId = parseInt(id);
    if (isNaN(trainingId)) {
      return NextResponse.json(
        { error: "Невірний ID тренування" },
        { status: 400 }
      );
    }

    const bookings = await trainingBookingService.getBookingsByTrainingId(
      trainingId
    );
    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Помилка отримання записів:", error);
    return NextResponse.json(
      { error: "Помилка отримання записів" },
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
    const trainingId = parseInt(id);
    if (isNaN(trainingId)) {
      return NextResponse.json(
        { error: "Невірний ID тренування" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { clientId } = body;

    if (!clientId) {
      return NextResponse.json(
        { error: "ID клієнта обов'язковий" },
        { status: 400 }
      );
    }

    const booking = await trainingBookingService.createBooking({
      trainingId,
      clientId: parseInt(clientId),
      status: "confirmed",
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error: any) {
    console.error("Помилка створення запису:", error);
    return NextResponse.json(
      { error: error.message || "Помилка створення запису" },
      { status: 400 }
    );
  }
}

