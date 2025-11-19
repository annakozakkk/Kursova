import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

const clientService = container.clientService;

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q");

    if (!query || query.trim() === "") {
      return NextResponse.json([]);
    }

    const results = await clientService.searchClients(query);
    return NextResponse.json(results);
  } catch (error) {
    console.error("Помилка пошуку клієнтів:", error);
    return NextResponse.json(
      { error: "Помилка пошуку клієнтів" },
      { status: 500 }
    );
  }
}
