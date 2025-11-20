import { db } from "../db";
import { halls } from "../db/schema";

const defaultHalls = [
  {
    name: "Основний зал",
    capacity: 30,
    description: "Великий зал для групових тренувань",
  },
  {
    name: "Малий зал",
    capacity: 15,
    description: "Зал для індивідуальних та малих груп",
  },
  {
    name: "Кардіо зал",
    capacity: 20,
    description: "Зал з кардіо обладнанням",
  },
  {
    name: "Силовий зал",
    capacity: 25,
    description: "Зал з силовим обладнанням",
  },
  {
    name: "Йога зал",
    capacity: 12,
    description: "Зал для йоги та стретчингу",
  },
];

async function seedHalls() {
  try {
    console.log("Початок заповнення таблиці halls...");

    const existingHalls = await db.select().from(halls);
    
    if (existingHalls.length > 0) {
      console.log(
        `В таблиці вже є ${existingHalls.length} залів. Пропускаємо заповнення.`
      );
      return;
    }

    await db.insert(halls).values(defaultHalls);

    console.log(`Успішно додано ${defaultHalls.length} залів:`);
    defaultHalls.forEach((hall, index) => {
      console.log(`${index + 1}. ${hall.name} (місткість: ${hall.capacity})`);
    });
  } catch (error) {
    console.error("Помилка заповнення таблиці halls:", error);
    throw error;
  }
}

seedHalls()
  .then(() => {
    console.log("Заповнення завершено успішно!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Помилка:", error);
    process.exit(1);
  });

