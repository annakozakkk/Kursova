# Система управління фітнес-клубом

## Опис проекту

Інформаційна система для автоматизації роботи фітнес-клубу з повним функціоналом обліку клієнтів, тренерів, тренувань та звітності.

## Технологічний стек

- **Framework**: Next.js 16 (App Router)
- **Frontend**: React 19 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **База даних**: SQLite
- **Архітектура**: REST API через Next.js API Routes

## Структура проекту

```
kursova/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes (Backend)
│   │   ├── clients/              # API для клієнтів
│   │   ├── memberships/          # API для абонементів
│   │   ├── visits/               # API для відвідувань
│   │   ├── trainers/             # API для тренерів
│   │   ├── trainings/            # API для тренувань
│   │   ├── reports/              # API для звітів
│   │   └── tariff-plans/        # API для тарифних планів
│   ├── clients/                  # Frontend сторінки клієнтів
│   ├── trainers/                 # Frontend сторінки тренерів
│   ├── trainings/                # Frontend сторінки тренувань
│   ├── visits/                   # Frontend сторінки відвідувань
│   ├── reports/                  # Frontend сторінки звітів
│   ├── tariff-plans/             # Frontend сторінки тарифних планів
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                   # Головна сторінка
│   └── globals.css                # Глобальні стилі
├── lib/                          # Утиліти та допоміжні функції
│   ├── api/                      # API клієнти
│   ├── database/                 # Підключення до БД
│   ├── repositories/             # Repository pattern
│   ├── services/                 # Бізнес-логіка
│   ├── factories/                # Factory patterns
│   ├── strategies/               # Strategy patterns
│   ├── observers/                # Observer patterns
│   └── facades/                  # Facade patterns
├── database/                     # Схема та міграції БД
│   ├── schema.sql                # Схема бази даних
│   └── seed.sql                  # Тестові дані
├── docs/                         # Документація
│   ├── use-cases.md              # Use Cases діаграма
│   ├── uml-class-diagram.md      # UML діаграма класів
│   └── design-patterns.md        # Опис шаблонів проектування
├── components/                   # React компоненти
├── types/                        # TypeScript типи
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.ts
```

## Встановлення та запуск

```bash
# Встановити залежності
npm install

# Запустити dev сервер
npm run dev
```

Додаток буде доступний на http://localhost:3000

## Основні функції

- Облік клієнтів та абонементів
- Відстеження відвідувань
- Управління тренерами
- Запис на тренування
- Тарифні плани
- Автоматичні повідомлення
- Звітність

## Застосовані шаблони проектування

- **Factory Method** - створення абонементів
- **Strategy** - тарифні плани
- **Observer** - повідомлення про абонементи
- **Repository** - робота з БД
- **Singleton** - підключення до БД
- **Facade** - спрощення операцій
