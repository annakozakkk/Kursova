import { NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const hallService = container.hallService;

export async function GET() {
  try {
    const hallsList = await hallService.getAllHalls();
    return NextResponse.json(hallsList);
  } catch (error) {
    console.error("Помилка отримання залів:", error);
    return NextResponse.json(
      { error: "Помилка отримання залів" },
      { status: 500 }
    );
  }
}

