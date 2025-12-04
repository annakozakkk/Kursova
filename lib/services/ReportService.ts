import { ReportRepository } from "../repositories/ReportRepository";

export class ReportService {
  private reportRepository: ReportRepository;

  constructor(reportRepository?: ReportRepository) {
    this.reportRepository = reportRepository || new ReportRepository();
  }

  async getClientActivityReport() {
    return await this.reportRepository.getClientsWithVisitActivity();
  }

  async getRevenueReport(period: "month" | "year", year: number, month?: number) {
    if (period === "month" && month) {
      return await this.reportRepository.getRevenueByMonth(year, month);
    } else {
      return await this.reportRepository.getRevenueByYear(year);
    }
  }

  async getUtilizationReport(date: Date) {
    const [trainers, halls] = await Promise.all([
      this.reportRepository.getTrainerUtilization(date),
      this.reportRepository.getHallUtilization(date),
    ]);

    return { trainers, halls };
  }
}
