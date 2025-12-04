import { NextResponse } from "next/server";
import { container } from "@/lib/di/Container";

export async function GET() {
  try {
    const reportService = container.reportService;
    const data = await reportService.getClientActivityReport();

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Error in clients report:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}
