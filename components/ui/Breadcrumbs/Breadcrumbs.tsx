import Link from "next/link";
import { Home, ChevronLeft } from "lucide-react";
import styles from "./Breadcrumbs.module.scss";

interface BreadcrumbsProps {
  items: {
    label: string;
    href?: string;
  }[];
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  return (
    <nav className={styles.breadcrumbs}>
      <Link href="/home" className={styles.homeLink}>
        <Home size={18} />
        <span>Головна</span>
      </Link>
      {items.map((item, index) => (
        <div key={index} className={styles.breadcrumbItem}>
          <ChevronLeft size={16} className={styles.separator} />
          {item.href ? (
            <Link href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ) : (
            <span className={styles.current}>{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
