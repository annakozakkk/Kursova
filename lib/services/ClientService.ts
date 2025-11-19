import {
  ClientRepository,
  CreateClientDto,
  UpdateClientDto,
} from "../repositories/ClientRepository";
import { MembershipRepository } from "../repositories/MembershipRepository";
import { MembershipFactory } from "../factories/MembershipFactory";
import { TariffPlanRepository } from "../repositories/TariffPlanRepository";

export class ClientService {
  private clientRepository: ClientRepository;
  private membershipRepository: MembershipRepository;
  private tariffPlanRepository: TariffPlanRepository;
  private membershipFactory: MembershipFactory;

  constructor(
    clientRepository?: ClientRepository,
    membershipRepository?: MembershipRepository,
    tariffPlanRepository?: TariffPlanRepository,
    membershipFactory?: MembershipFactory
  ) {
    this.clientRepository = clientRepository || new ClientRepository();
    this.membershipRepository =
      membershipRepository || new MembershipRepository();
    this.tariffPlanRepository =
      tariffPlanRepository || new TariffPlanRepository();
    this.membershipFactory =
      membershipFactory ||
      new MembershipFactory(
        this.tariffPlanRepository,
        this.membershipRepository
      );
  }

  async createClient(
    clientData: CreateClientDto,
    tariffPlanId?: number
  ): Promise<any> {
    const client = await this.clientRepository.create(clientData);

    if (tariffPlanId) {
      const tariffPlan = await this.tariffPlanRepository.findById(tariffPlanId);
      if (!tariffPlan) {
        throw new Error("Тарифний план не знайдено");
      }

      await this.membershipFactory.createMembership(client.id, tariffPlanId);
    }

    return client;
  }

  async updateClient(
    clientId: number,
    clientData: UpdateClientDto,
    tariffPlanId?: number | null
  ): Promise<any> {
    const client = await this.clientRepository.update(clientId, clientData);

    if (tariffPlanId !== undefined) {
      if (tariffPlanId === null) {
        await this.membershipRepository.deactivate(clientId);
      } else {
        const existingMembership =
          await this.membershipRepository.findActiveByClientId(clientId);

        if (existingMembership) {
          await this.membershipFactory.createMembership(clientId, tariffPlanId);
        } else {
          await this.membershipFactory.createMembership(clientId, tariffPlanId);
        }
      }
    }

    return this.clientRepository.findById(clientId);
  }

  async getClientDetails(clientId: number): Promise<any> {
    return await this.clientRepository.findById(clientId);
  }

  async getAllClients(): Promise<any[]> {
    return await this.clientRepository.findAll();
  }

  async searchClients(query: string): Promise<any[]> {
    return await this.clientRepository.search(query);
  }
}
