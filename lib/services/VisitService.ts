import {
  VisitRepository,
  CreateVisitDto,
} from "../repositories/VisitRepository";
import { MembershipRepository } from "../repositories/MembershipRepository";

/**
 * Service Layer Pattern для відвідувань
 */
export class VisitService {
  private visitRepository: VisitRepository;
  private membershipRepository: MembershipRepository;

  constructor(
    visitRepository?: VisitRepository,
    membershipRepository?: MembershipRepository
  ) {
    // Dependency Injection
    this.visitRepository = visitRepository || new VisitRepository();
    this.membershipRepository =
      membershipRepository || new MembershipRepository();
  }

  /**
   * Зареєструвати відвідування
   */
  async registerVisit(clientId: number): Promise<any> {
    // Перевірити активний абонемент
    const activeMembership =
      await this.membershipRepository.findActiveByClientId(clientId);

    if (!activeMembership) {
      throw new Error("У клієнта немає активного абонемента");
    }

    // Створити відвідування
    return await this.visitRepository.create({ clientId });
  }

  /**
   * Отримати сьогоднішні відвідування
   */
  async getTodayVisits(): Promise<any[]> {
    return await this.visitRepository.findToday();
  }

  /**
   * Отримати статистику за день
   */
  async getTodayStats(): Promise<{
    totalVisits: number;
    uniqueClients: number;
  }> {
    return await this.visitRepository.getTodayStats();
  }
}
