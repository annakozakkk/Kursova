import { NextResponse } from "next/server";
import { db } from "@/db";
import { halls } from "@/db/schema";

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

export async function POST() {
  try {
    console.log("Початок заповнення таблиці halls через API...");

    const existingHalls = await db.select().from(halls);

    if (existingHalls.length > 0) {
      console.log(
        `В таблиці вже є ${existingHalls.length} залів. Пропускаємо заповнення.`
      );
      return NextResponse.json(
        { message: "Зали вже існують, заповнення пропущено." },
        { status: 200 }
      );
    }

    await db.insert(halls).values(defaultHalls);

    console.log(`Успішно додано ${defaultHalls.length} залів.`);
    return NextResponse.json(
      { message: `Успішно додано ${defaultHalls.length} залів.` },
      { status: 201 }
    );
  } catch (error) {
    console.error("Помилка заповнення таблиці halls:", error);
    return NextResponse.json(
      { error: "Помилка заповнення таблиці halls" },
      { status: 500 }
    );
  }
}

