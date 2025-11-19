import type { Metadata } from "next";
import styles from "./layout.module.scss";
export const metadata: Metadata = {
  title: "Система управління фітнес-клубом",
  description: "Інформаційна система для автоматизації роботи фітнес-клубу",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className={styles.body}>{children}</body>
    </html>
  );
}
