import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const period = searchParams.get("period") as "month" | "year" || "month";
    const year = parseInt(searchParams.get("year") || new Date().getFullYear().toString());
    const month = searchParams.get("month") ? parseInt(searchParams.get("month")!) : new Date().getMonth() + 1;

    const reportService = container.reportService;
    const data = await reportService.getRevenueReport(period, year, month);

    return NextResponse.json({ success: true, data, period, year, month });
  } catch (error: any) {
    console.error("Error in revenue report:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}
