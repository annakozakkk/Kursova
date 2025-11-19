/**
 * Strategy Pattern для тарифних планів
 * Кожен тип тарифу має свою стратегію розрахунку дат та валідації
 * Забезпечує Open/Closed Principle - можна додавати нові типи без зміни існуючого коду
 */

export interface TariffStrategy {
  /**
   * Розрахувати дату закінчення на основі дати початку
   */
  calculateEndDate(startDate: Date): Date;

  /**
   * Розрахувати ціну (може включати знижки, бонуси тощо)
   */
  calculatePrice(basePrice: number): number;

  /**
   * Валідувати абонемент (перевірка правил для конкретного типу)
   */
  validateMembership(startDate: Date, endDate: Date): boolean;

  /**
   * Отримати тип стратегії
   */
  getType(): string;
}

/**
 * Стратегія для разового відвідування
 */
export class SingleVisitStrategy implements TariffStrategy {
  calculateEndDate(startDate: Date): Date {
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 1); // 1 день
    return endDate;
  }

  calculatePrice(basePrice: number): number {
    return basePrice; // Без змін
  }

  validateMembership(startDate: Date, endDate: Date): boolean {
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1; // Має бути рівно 1 день
  }

  getType(): string {
    return "single";
  }
}

/**
 * Стратегія для місячного абонемента
 */
export class MonthlyStrategy implements TariffStrategy {
  calculateEndDate(startDate: Date): Date {
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + 1); // +1 місяць
    return endDate;
  }

  calculatePrice(basePrice: number): number {
    return basePrice; // Можна додати знижку для постійних клієнтів
  }

  validateMembership(startDate: Date, endDate: Date): boolean {
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 28 && diffDays <= 31; // Приблизно місяць
  }

  getType(): string {
    return "monthly";
  }
}

/**
 * Стратегія для річного абонемента
 */
export class YearlyStrategy implements TariffStrategy {
  calculateEndDate(startDate: Date): Date {
    const endDate = new Date(startDate);
    endDate.setFullYear(endDate.getFullYear() + 1); // +1 рік
    return endDate;
  }

  calculatePrice(basePrice: number): number {
    // Знижка 10% для річного абонемента
    return basePrice * 0.9;
  }

  validateMembership(startDate: Date, endDate: Date): boolean {
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 365 && diffDays <= 366; // Приблизно рік
  }

  getType(): string {
    return "yearly";
  }
}

/**
 * Стратегія для квартального абонемента
 */
export class QuarterlyStrategy implements TariffStrategy {
  calculateEndDate(startDate: Date): Date {
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + 3); // +3 місяці
    return endDate;
  }

  calculatePrice(basePrice: number): number {
    // Знижка 5% для квартального абонемента
    return basePrice * 0.95;
  }

  validateMembership(startDate: Date, endDate: Date): boolean {
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 90 && diffDays <= 92; // Приблизно 3 місяці
  }

  getType(): string {
    return "quarterly";
  }
}

/**
 * Context клас для використання стратегій
 * Використовує Dependency Inversion Principle
 */
export class TariffStrategyContext {
  private strategy: TariffStrategy;

  constructor(strategy: TariffStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: TariffStrategy): void {
    this.strategy = strategy;
  }

  calculateEndDate(startDate: Date): Date {
    return this.strategy.calculateEndDate(startDate);
  }

  calculatePrice(basePrice: number): number {
    return this.strategy.calculatePrice(basePrice);
  }

  validateMembership(startDate: Date, endDate: Date): boolean {
    return this.strategy.validateMembership(startDate, endDate);
  }

  getType(): string {
    return this.strategy.getType();
  }
}

/**
 * Factory для створення стратегій на основі типу тарифу
 */
export class TariffStrategyFactory {
  static create(type: string): TariffStrategy {
    switch (type) {
      case "single":
        return new SingleVisitStrategy();
      case "monthly":
        return new MonthlyStrategy();
      case "yearly":
        return new YearlyStrategy();
      case "quarterly":
        return new QuarterlyStrategy();
      default:
        throw new Error(`Невідомий тип тарифу: ${type}`);
    }
  }
}
