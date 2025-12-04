import { NextRequest, NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const dateParam = searchParams.get("date");
    const date = dateParam ? new Date(dateParam) : new Date();

    const reportService = container.reportService;
    const data = await reportService.getUtilizationReport(date);

    return NextResponse.json({ success: true, data, date: date.toISOString().split("T")[0] });
  } catch (error: any) {
    console.error("Error in utilization report:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}
