"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import styles from "./nav-links.module.css";

const links = [
  { href: "/dashboard", label: "개요", icon: "▦" },
  { href: "/dashboard/invoices", label: "송장", icon: "▤" },
  { href: "/dashboard/customers", label: "고객", icon: "♙" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className={styles.links} aria-label="대시보드 메뉴">
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(styles.link, { [styles.active]: isActive })}
            aria-current={isActive ? "page" : undefined}
          >
            <span className={styles.icon} aria-hidden="true">{link.icon}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
