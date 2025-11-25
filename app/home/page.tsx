"use client";

import Link from "next/link";
import styles from "./HomePage.module.scss";

export default function Home() {
  const navigationItems = [
    {
      title: "Клієнти",
      description: "Управління клієнтами та їх абонементами",
      href: "/clients",
      icon: "👥",
      color: "#3b82f6",
    },
    {
      title: "Тренери",
      description: "Управління тренерами та їх графіками",
      href: "/trainers",
      icon: "💪",
      color: "#10b981",
    },
    {
      title: "Тренування",
      description: "Перегляд та запис на тренування",
      href: "/trainings",
      icon: "🏋️",
      color: "#f59e0b",
    },
    {
      title: "Відвідування",
      description: "Реєстрація відвідувань та статистика",
      href: "/visits",
      icon: "📊",
      color: "#8b5cf6",
    },
    {
      title: "Зали",
      description: "Управління залами та їх місткістю",
      href: "/halls",
      icon: "🏢",
      color: "#ef4444",
    },
    {
      title: "Тарифні плани",
      description: "Управління тарифними планами",
      href: "/tariff-plans",
      icon: "💰",
      color: "#06b6d4",
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Система управління фітнес-клубом</h1>
        <p className={styles.subtitle}>Автоматизація роботи фітнес-клубу</p>
      </div>

      <div className={styles.navigationGrid}>
        {navigationItems.map((item) => (
          <Link key={item.href} href={item.href} className={styles.navCard}>
            <div
              className={styles.cardIcon}
              style={{ backgroundColor: `${item.color}20` }}
            >
              <span className={styles.icon}>{item.icon}</span>
            </div>
            <div className={styles.cardContent}>
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <p className={styles.cardDescription}>{item.description}</p>
            </div>
            <div className={styles.cardArrow}>→</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
