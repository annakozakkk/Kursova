import { TariffPlanRepository } from "../repositories/TariffPlanRepository";
import { CreateTariffPlanDto } from "../repositories/TariffPlanRepository";

/**
 * Service Layer Pattern для тарифних планів
 * Інкапсулює бізнес-логіку для тарифних планів
 * Розділяє відповідальності між Repository (доступ до даних) та Service (бізнес-логіка)
 */
export class TariffPlanService {
  private tariffPlanRepository: TariffPlanRepository;

  constructor(tariffPlanRepository?: TariffPlanRepository) {
    // Dependency Injection - можна передати залежність або створити нову
    this.tariffPlanRepository =
      tariffPlanRepository || new TariffPlanRepository();
  }

  /**
   * Отримати тарифний план за ID
   */
  async getTariffPlanById(id: number): Promise<any | null> {
    return await this.tariffPlanRepository.findById(id);
  }

  /**
   * Отримати всі тарифні плани (відсортовані за датою створення)
   */
  async getAllTariffPlans(): Promise<any[]> {
    const plans = await this.tariffPlanRepository.findAll();
    // Сортуємо за датою створення (найновіші спочатку)
    return plans.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();
      return dateB - dateA;
    });
  }

  /**
   * Створити новий тарифний план
   */
  async createTariffPlan(data: CreateTariffPlanDto): Promise<any> {
    // Валідація типу
    const validTypes = ["single", "monthly", "yearly", "quarterly"];
    if (!validTypes.includes(data.type)) {
      throw new Error(`Тип має бути одним з: ${validTypes.join(", ")}`);
    }

    // Перевірка унікальності назви
    const existingPlans = await this.tariffPlanRepository.findAll();
    const existingPlan = existingPlans.find((plan) => plan.name === data.name);

    if (existingPlan) {
      throw new Error("Тарифний план з такою назвою вже існує");
    }

    return await this.tariffPlanRepository.create(data);
  }

  /**
   * Оновити тарифний план
   */
  async updateTariffPlan(
    id: number,
    data: Partial<CreateTariffPlanDto>
  ): Promise<any> {
    return await this.tariffPlanRepository.update(id, data);
  }

  /**
   * Видалити тарифний план
   */
  async deleteTariffPlan(id: number): Promise<boolean> {
    return await this.tariffPlanRepository.delete(id);
  }
}
