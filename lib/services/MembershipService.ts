import { MembershipRepository } from "../repositories/MembershipRepository";
import { TariffPlanRepository } from "../repositories/TariffPlanRepository";
import { CreateMembershipDto } from "../repositories/MembershipRepository";

/**
 * Service Layer Pattern для абонементів
 * Інкапсулює бізнес-логіку для абонементів
 * Розділяє відповідальності між Repository (доступ до даних) та Service (бізнес-логіка)
 */
export class MembershipService {
  private membershipRepository: MembershipRepository;
  private tariffPlanRepository: TariffPlanRepository;

  constructor(
    membershipRepository?: MembershipRepository,
    tariffPlanRepository?: TariffPlanRepository
  ) {
    // Dependency Injection - можна передати залежності або створити нові
    this.membershipRepository =
      membershipRepository || new MembershipRepository();
    this.tariffPlanRepository =
      tariffPlanRepository || new TariffPlanRepository();
  }

  /**
   * Оновити або створити абонемент для клієнта
   * Якщо абонемент існує - оновлює його
   * Якщо абонемент не існує - створює новий
   */
  async updateOrCreateMembership(
    clientId: number,
    tariffPlanId: number
  ): Promise<any> {
    // Отримуємо тарифний план
    const tariff = await this.tariffPlanRepository.findById(tariffPlanId);
    if (!tariff) {
      throw new Error("Тарифний план не знайдено");
    }

    // Розраховуємо дати: startDate = today, endDate = today + durationDays
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + Number(tariff.durationDays));

    // Перевіряємо, чи існує абонемент
    const existingMembership = await this.membershipRepository.findByClientId(
      clientId
    );

    if (existingMembership) {
      // Оновлюємо існуючий абонемент
      return await this.membershipRepository.update(
        existingMembership.membership.id,
        {
          clientId,
          tariffPlanId,
          startDate,
          endDate,
          isActive: true,
        }
      );
    } else {
      // Створюємо новий абонемент
      const membershipData: CreateMembershipDto = {
        clientId,
        tariffPlanId,
        startDate,
        endDate,
        isActive: true,
        createdAt: new Date(),
      };

      return await this.membershipRepository.create(membershipData);
    }
  }

  /**
   * Отримати активний абонемент клієнта
   */
  async getActiveMembership(clientId: number): Promise<any | null> {
    return await this.membershipRepository.findActiveByClientId(clientId);
  }

  /**
   * Отримати будь-який абонемент клієнта (активний або неактивний)
   */
  async getMembershipByClientId(clientId: number): Promise<any | null> {
    return await this.membershipRepository.findByClientId(clientId);
  }

  /**
   * Деактивувати абонемент клієнта
   */
  async deactivateMembership(clientId: number): Promise<boolean> {
    return await this.membershipRepository.deactivate(clientId);
  }
}
