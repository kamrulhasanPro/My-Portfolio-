"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNavLink({ href, Icon, navName, end = false }) {
  const pathname = usePathname();
  const isActive = end ? pathname === href : pathname.startsWith(href);
  const linkDefault = `is-drawer-close:tooltip is-drawer-close:tooltip-right`;

  return (
    <li>
      <Link
        href={href}
        className={isActive ? `bg-primary/20 ${linkDefault}` : linkDefault}
        data-tip={navName}
      >
        <Icon size={24} />
        <span className="is-drawer-close:hidden">{navName}</span>
      </Link>
    </li>
  );
}
