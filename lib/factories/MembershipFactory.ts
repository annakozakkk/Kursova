import { TariffPlanRepository } from "../repositories/TariffPlanRepository";
import {
  MembershipRepository,
  CreateMembershipDto,
} from "../repositories/MembershipRepository";
import {
  TariffStrategyFactory,
  TariffStrategyContext,
} from "../strategies/TariffStrategy";

export class MembershipFactory {
  private tariffPlanRepository: TariffPlanRepository;
  private membershipRepository: MembershipRepository;

  constructor(
    tariffPlanRepository: TariffPlanRepository,
    membershipRepository: MembershipRepository
  ) {
    this.tariffPlanRepository = tariffPlanRepository;
    this.membershipRepository = membershipRepository;
  }

  async createMembership(
    clientId: number,
    tariffPlanId: number,
    startDate?: Date
  ): Promise<any> {
    const tariffPlan = await this.tariffPlanRepository.findById(tariffPlanId);
    if (!tariffPlan) {
      throw new Error("Тарифний план не знайдено");
    }

    const strategy = TariffStrategyFactory.create(tariffPlan.type);
    const context = new TariffStrategyContext(strategy);

    const actualStartDate = startDate || new Date();
    const endDate = context.calculateEndDate(actualStartDate);

    if (!context.validateMembership(actualStartDate, endDate)) {
      throw new Error("Невірні дати для абонемента");
    }

    const membershipData: CreateMembershipDto = {
      clientId,
      tariffPlanId,
      startDate: actualStartDate,
      endDate,
      isActive: true,
    };

    return await this.membershipRepository.create(membershipData);
  }

  async renewMembership(clientId: number, tariffPlanId: number): Promise<any> {
    const currentMembership =
      await this.membershipRepository.findActiveByClientId(clientId);

    const startDate = currentMembership
      ? new Date(currentMembership.membership.endDate)
      : new Date();

    return this.createMembership(clientId, tariffPlanId, startDate);
  }
}
