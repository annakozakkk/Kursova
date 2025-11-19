import { ClientRepository } from "../repositories/ClientRepository";
import { MembershipRepository } from "../repositories/MembershipRepository";
import { TariffPlanRepository } from "../repositories/TariffPlanRepository";
import { VisitRepository } from "../repositories/VisitRepository";
import { ClientService } from "../services/ClientService";
import { VisitService } from "../services/VisitService";
import { TariffPlanService } from "../services/TariffPlanService";
import { MembershipService } from "../services/MembershipService";
import { MembershipFactory } from "../factories/MembershipFactory";

export class Container {
  private static instance: Container;

  // Repositories
  private _clientRepository?: ClientRepository;
  private _membershipRepository?: MembershipRepository;
  private _tariffPlanRepository?: TariffPlanRepository;
  private _visitRepository?: VisitRepository;

  // Services
  private _clientService?: ClientService;
  private _visitService?: VisitService;
  private _tariffPlanService?: TariffPlanService;
  private _membershipService?: MembershipService;

  // Factories
  private _membershipFactory?: MembershipFactory;

  private constructor() {
    // Приватний конструктор для Singleton
  }

  /**
   * Отримати єдиний екземпляр контейнера
   */
  static getInstance(): Container {
    if (!Container.instance) {
      Container.instance = new Container();
    }
    return Container.instance;
  }

  // Getters для Repositories
  get clientRepository(): ClientRepository {
    if (!this._clientRepository) {
      this._clientRepository = new ClientRepository();
    }
    return this._clientRepository;
  }

  get membershipRepository(): MembershipRepository {
    if (!this._membershipRepository) {
      this._membershipRepository = new MembershipRepository();
    }
    return this._membershipRepository;
  }

  get tariffPlanRepository(): TariffPlanRepository {
    if (!this._tariffPlanRepository) {
      this._tariffPlanRepository = new TariffPlanRepository();
    }
    return this._tariffPlanRepository;
  }

  get visitRepository(): VisitRepository {
    if (!this._visitRepository) {
      this._visitRepository = new VisitRepository();
    }
    return this._visitRepository;
  }

  // Getters для Factories
  get membershipFactory(): MembershipFactory {
    if (!this._membershipFactory) {
      this._membershipFactory = new MembershipFactory(
        this.tariffPlanRepository,
        this.membershipRepository
      );
    }
    return this._membershipFactory;
  }

  // Getters для Services
  get clientService(): ClientService {
    if (!this._clientService) {
      this._clientService = new ClientService(
        this.clientRepository,
        this.membershipRepository,
        this.tariffPlanRepository,
        this.membershipFactory
      );
    }
    return this._clientService;
  }

  get visitService(): VisitService {
    if (!this._visitService) {
      this._visitService = new VisitService(
        this.visitRepository,
        this.membershipRepository
      );
    }
    return this._visitService;
  }

  get tariffPlanService(): TariffPlanService {
    if (!this._tariffPlanService) {
      this._tariffPlanService = new TariffPlanService(
        this.tariffPlanRepository
      );
    }
    return this._tariffPlanService;
  }

  get membershipService(): MembershipService {
    if (!this._membershipService) {
      this._membershipService = new MembershipService(
        this.membershipRepository,
        this.tariffPlanRepository
      );
    }
    return this._membershipService;
  }
}

/**
 * Глобальний експорт для зручності
 */
export const container = Container.getInstance();
