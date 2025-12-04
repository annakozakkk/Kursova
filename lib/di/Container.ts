import { ClientRepository } from "../repositories/ClientRepository";
import { MembershipRepository } from "../repositories/MembershipRepository";
import { TariffPlanRepository } from "../repositories/TariffPlanRepository";
import { VisitRepository } from "../repositories/VisitRepository";
import { TrainerRepository } from "../repositories/TrainerRepository";
import { HallRepository } from "../repositories/HallRepository";
import { TrainingRepository } from "../repositories/TrainingRepository";
import { TrainingBookingRepository } from "../repositories/TrainingBookingRepository";
import { ClientService } from "../services/ClientService";
import { VisitService } from "../services/VisitService";
import { TariffPlanService } from "../services/TariffPlanService";
import { MembershipService } from "../services/MembershipService";
import { TrainerService } from "../services/TrainerService";
import { HallService } from "../services/HallService";
import { TrainingService } from "../services/TrainingService";
import { TrainingBookingService } from "../services/TrainingBookingService";
import { NotificationService } from "../services/NotificationService";
import { NotificationRepository } from "../repositories/NotificationRepository";
import { ReportService } from "../services/ReportService";
import { ReportRepository } from "../repositories/ReportRepository";
import { MembershipFactory } from "../factories/MembershipFactory";

export class Container {
  private static instance: Container;

  private _clientRepository?: ClientRepository;
  private _membershipRepository?: MembershipRepository;
  private _tariffPlanRepository?: TariffPlanRepository;
  private _visitRepository?: VisitRepository;
  private _trainerRepository?: TrainerRepository;
  private _hallRepository?: HallRepository;
  private _trainingRepository?: TrainingRepository;
  private _trainingBookingRepository?: TrainingBookingRepository;
  private _notificationRepository?: NotificationRepository;
  private _reportRepository?: ReportRepository;

  private _clientService?: ClientService;
  private _visitService?: VisitService;
  private _tariffPlanService?: TariffPlanService;
  private _membershipService?: MembershipService;
  private _trainerService?: TrainerService;
  private _hallService?: HallService;
  private _trainingService?: TrainingService;
  private _trainingBookingService?: TrainingBookingService;
  private _notificationService?: NotificationService;
  private _reportService?: ReportService;

  private _membershipFactory?: MembershipFactory;

  private constructor() {}

  static getInstance(): Container {
    if (!Container.instance) {
      Container.instance = new Container();
    }
    return Container.instance;
  }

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

  get trainerRepository(): TrainerRepository {
    if (!this._trainerRepository) {
      this._trainerRepository = new TrainerRepository();
    }
    return this._trainerRepository;
  }

  get hallRepository(): HallRepository {
    if (!this._hallRepository) {
      this._hallRepository = new HallRepository();
    }
    return this._hallRepository;
  }

  get trainingRepository(): TrainingRepository {
    if (!this._trainingRepository) {
      this._trainingRepository = new TrainingRepository();
    }
    return this._trainingRepository;
  }

  get trainingBookingRepository(): TrainingBookingRepository {
    if (!this._trainingBookingRepository) {
      this._trainingBookingRepository = new TrainingBookingRepository();
    }
    return this._trainingBookingRepository;
  }

  get notificationRepository(): NotificationRepository {
    if (!this._notificationRepository) {
      this._notificationRepository = new NotificationRepository();
    }
    return this._notificationRepository;
  }

  get reportRepository(): ReportRepository {
    if (!this._reportRepository) {
      this._reportRepository = new ReportRepository();
    }
    return this._reportRepository;
  }

  get membershipFactory(): MembershipFactory {
    if (!this._membershipFactory) {
      this._membershipFactory = new MembershipFactory(
        this.tariffPlanRepository,
        this.membershipRepository
      );
    }
    return this._membershipFactory;
  }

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

  get trainerService(): TrainerService {
    if (!this._trainerService) {
      this._trainerService = new TrainerService(this.trainerRepository);
    }
    return this._trainerService;
  }

  get hallService(): HallService {
    if (!this._hallService) {
      this._hallService = new HallService(this.hallRepository);
    }
    return this._hallService;
  }

  get trainingService(): TrainingService {
    if (!this._trainingService) {
      this._trainingService = new TrainingService(this.trainingRepository);
    }
    return this._trainingService;
  }

  get trainingBookingService(): TrainingBookingService {
    if (!this._trainingBookingService) {
      this._trainingBookingService = new TrainingBookingService(
        this.trainingBookingRepository,
        this.trainingRepository,
        this.membershipRepository
      );
    }
    return this._trainingBookingService;
  }

  get notificationService(): NotificationService {
    if (!this._notificationService) {
      this._notificationService = new NotificationService(
        this.notificationRepository
      );
    }
    return this._notificationService;
  }

  get reportService(): ReportService {
    if (!this._reportService) {
      this._reportService = new ReportService(this.reportRepository);
    }
    return this._reportService;
  }
}

export const container = Container.getInstance();
