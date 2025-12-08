# Система управління фітнес-клубом

## 📋 Опис проекту

Інформаційна система для автоматизації роботи фітнес-клубу з повним функціоналом обліку клієнтів, тренерів, тренувань та звітності.

## 🚀 Швидкий старт

### Вимоги

- **Node.js** 18.0.0 або вище
- **npm** 9.0.0 або вище (або **yarn**)
- **MySQL** 8.0.0 або вище
- **Git** (для клонування репозиторію)

### Крок 1: Клонування репозиторію

```bash
git clone <repository-url>
cd kursova
```

### Крок 2: Встановлення залежностей

```bash
npm install
```

або з yarn:

```bash
yarn install
```

### Крок 3: Налаштування бази даних

1. Створіть файл `.env.local` в корені проекту:

```bash
cp .env.example .env.local
```

2. Відредагуйте `.env.local` та вкажіть параметри підключення до MySQL:

```env
DATABASE_URL="mysql://username:password@localhost:3306/fitness_club"
```

**Приклад:**
```env
DATABASE_URL="mysql://root:yourpassword@localhost:3306/fitness_club"
```

### Крок 4: Створення бази даних

1. Підключіться до MySQL:

```bash
mysql -u root -p
```

2. Створіть базу даних:

```sql
CREATE DATABASE fitness_club CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Крок 5: Застосування схеми бази даних

```bash
npm run db:push
```

Ця команда створить всі необхідні таблиці в базі даних.

### Крок 6: Заповнення тестовими даними (опціонально)

```bash
npm run seed:halls
```

### Крок 7: Запуск додатку

**Режим розробки:**

```bash
npm run dev
```

Додаток буде доступний на [http://localhost:3000](http://localhost:3000)

**Режим продакшену:**

```bash
npm run build
npm start
```

## 📁 Структура проекту

```
kursova/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes (Backend)
│   │   ├── clients/              # API для клієнтів
│   │   ├── trainers/             # API для тренерів
│   │   ├── trainings/            # API для тренувань
│   │   ├── visits/               # API для відвідувань
│   │   ├── halls/                # API для залів
│   │   └── tariff-plans/         # API для тарифних планів
│   ├── clients/                  # Frontend сторінки клієнтів
│   ├── trainers/                 # Frontend сторінки тренерів
│   ├── trainings/                # Frontend сторінки тренувань
│   ├── visits/                   # Frontend сторінки відвідувань
│   ├── halls/                    # Frontend сторінки залів
│   ├── tariff-plans/             # Frontend сторінки тарифів
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Головна сторінка
├── components/                   # React компоненти
│   ├── features/                # Feature-специфічні компоненти
│   │   ├── Clients/             # Компоненти для клієнтів
│   │   ├── Trainers/             # Компоненти для тренерів
│   │   ├── Trainings/            # Компоненти для тренувань
│   │   └── Visits/               # Компоненти для відвідувань
│   └── ui/                       # Переіспользувані UI компоненти
│       ├── Button/               # Кнопка
│       ├── InputField/           # Поле вводу
│       ├── Select/               # Випадаючий список
│       └── TimePicker/           # Вибір часу
├── lib/                          # Бізнес-логіка та утиліти
│   ├── di/                       # Dependency Injection
│   │   └── Container.ts         # DI контейнер (Singleton)
│   ├── repositories/             # Repository Pattern
│   │   ├── BaseRepository.ts    # Базовий репозиторій
│   │   ├── ClientRepository.ts
│   │   ├── MembershipRepository.ts
│   │   └── ...
│   ├── services/                 # Service Layer
│   │   ├── ClientService.ts
│   │   ├── TrainingService.ts
│   │   └── ...
│   ├── factories/                # Factory Pattern
│   │   └── MembershipFactory.ts
│   └── strategies/               # Strategy Pattern
│       └── TariffStrategy.ts
├── db/                           # База даних
│   ├── connection.ts             # Підключення до БД (Singleton)
│   ├── schema.ts                 # Схема БД (Drizzle)
│   └── relations.ts              # Зв'язки між таблицями
├── types/                        # TypeScript типи
│   ├── Client/
│   ├── Trainer/
│   ├── Training/
│   └── ...
├── package.json                  # Залежності проекту
├── tsconfig.json                 # Конфігурація TypeScript
├── next.config.ts                # Конфігурація Next.js
├── tailwind.config.ts            # Конфігурація Tailwind CSS
└── README.md                     # Цей файл
```

## 🛠️ Доступні скрипти

### Розробка

```bash
npm run dev          # Запуск dev сервера на http://localhost:3000
npm run build        # Збірка проекту для продакшену
npm run start        # Запуск production сервера
npm run lint         # Перевірка коду ESLint
```

### База даних

```bash
npm run db:generate  # Генерація міграцій Drizzle
npm run db:push      # Застосування схеми до БД
npm run db:migrate   # Застосування міграцій
npm run db:studio    # Відкриття Drizzle Studio (GUI для БД)
```

### Тестові дані

```bash
npm run seed:halls   # Заповнення залів тестовими даними
```

## 🗄️ База даних

### Структура БД

Система використовує MySQL з наступними основними таблицями:

- **clients** - Клієнти
- **tariff_plans** - Тарифні плани
- **memberships** - Абонементи
- **trainers** - Тренери
- **trainer_schedules** - Графіки тренерів
- **halls** - Зали
- **trainings** - Тренування
- **training_bookings** - Записи на тренування
- **visits** - Відвідування
- **notifications** - Сповіщення

### Міграції

Схема бази даних визначається в `db/schema.ts` та застосовується через Drizzle ORM:

```bash
npm run db:push
```

### Перегляд даних

Для перегляду даних в базі можна використати Drizzle Studio:

```bash
npm run db:studio
```

Відкриється веб-інтерфейс на `http://localhost:4983`

## 🎨 Технологічний стек

### Frontend

- **Next.js 16** - React фреймворк з App Router
- **React 19** - UI бібліотека
- **TypeScript 5** - Типізація
- **Tailwind CSS 4** - Utility-first CSS
- **React Hook Form 7** - Управління формами
- **Zod 4** - Валідація схем
- **SCSS Modules** - Модульні стилі

### Backend

- **Next.js API Routes** - RESTful API
- **Node.js** - Runtime середовище

### База даних

- **MySQL 8.0+** - Реляційна БД
- **Drizzle ORM 0.30** - TypeScript ORM
- **mysql2 3.6** - MySQL драйвер

### Інструменти

- **Drizzle Kit 0.21** - CLI для Drizzle
- **ESLint 9** - Лінтер
- **TypeScript Compiler** - Компіляція TS

## 📚 Документація

Детальна документація проекту знаходиться в:

- `COURSE_REPORT.md` - Повний звіт курсової роботи
- `PATTERNS_IMPLEMENTATION_SUMMARY.md` - Опис патернів проектування
- `FUNCTIONALITY_EXPLANATION.md` - Опис функціональності

## 🔧 Налаштування

### Змінні оточення

Створіть файл `.env.local` з наступними змінними:

```env
DATABASE_URL="mysql://username:password@localhost:3306/fitness_club"
```

### Конфігурація Next.js

Налаштування знаходяться в `next.config.ts`. За замовчуванням не потребує змін.

### Конфігурація TypeScript

Налаштування знаходяться в `tsconfig.json`. За замовчуванням не потребує змін.

## 🐛 Вирішення проблем

### Помилка підключення до БД

1. Перевірте, чи запущений MySQL сервер
2. Перевірте правильність `DATABASE_URL` в `.env.local`
3. Переконайтеся, що база даних створена

### Помилки при встановленні залежностей

```bash
# Очистка кешу та перевстановлення
rm -rf node_modules package-lock.json
npm install
```

### Помилки TypeScript

```bash
# Перевірка типів
npx tsc --noEmit
```

## 📝 Основні функції

- ✅ Облік клієнтів та абонементів
- ✅ Відстеження відвідувань
- ✅ Управління тренерами та їх графіками
- ✅ Створення та запис на тренування
- ✅ Тарифні плани з автоматичними розрахунками
- ✅ Статистика та звітність
- ✅ Фільтрація та пошук

## 🎯 Патерни проектування

Проект використовує наступні GoF-патерни:

- **Singleton** - DI контейнер, підключення до БД
- **Factory Method** - Створення абонементів, стратегій
- **Strategy** - Різні типи тарифних планів
- **Repository** - Абстракція доступу до даних
- **Dependency Injection** - Управління залежностями

